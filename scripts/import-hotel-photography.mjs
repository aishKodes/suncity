import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import sharp from "sharp";

// Explicitly selected hotel files only; never import unrelated Downloads content.
const source = process.argv[2];
if (!source) throw new Error("Pass the absolute hotel photography source directory.");
const selected = JSON.parse(await readFile("content/photography-selection.json", "utf8"));
const destination = "public/images/property";
const evidence = "artifacts/photography";
await mkdir(destination, { recursive: true });
await mkdir(evidence, { recursive: true });
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const files = (await readdir(source)).filter((name) =>
  /^(DSC_|EXECUT|SUPERIOR|SUNCITY HOTEL).*\.(jpe?g|webp|png)$/i.test(name),
).sort();
const inventory = [];
const photos = [];
for (const file of files) {
  const bytes = await readFile(path.join(source, file));
  const metadata = await sharp(bytes).metadata();
  const selection = selected.find((item) => item.file === file);
  inventory.push({
    file, width: metadata.width, height: metadata.height, bytes: bytes.length,
    sha256: hash(bytes), selected: !!selection,
    treatment: selection ? "Curated for website" : "Source retained in Downloads; alternate take or unselected label file",
    attribution: selection?.attribution,
  });
  if (!selection) continue;
  const assetName = selection.assetName || selection.id;
  const output = `${destination}/${assetName}.jpg`;
  // Rotate according to EXIF; retain real pixels, strip GPS/EXIF, never upscale.
  await sharp(bytes).rotate().resize({
    width: 2560, height: 2560, fit: "inside", withoutEnlargement: true,
  }).jpeg({ quality: 86, mozjpeg: true }).toFile(output);
  const optimized = await readFile(output);
  const dimensions = await sharp(optimized).metadata();
  let mobileSrc;
  if (["reception", "executive", "banquet"].includes(selection.id)) {
    const focal = selection.mobileFocal || selection.focal || { x: 50, y: 50 };
    const oriented = await sharp(bytes).rotate().toBuffer();
    const size = await sharp(oriented).metadata();
    const cropWidth = Math.round(size.height * 0.75);
    const left = Math.min(size.width - cropWidth, Math.max(0, Math.round(size.width * focal.x / 100 - cropWidth / 2)));
    const mobileFile = `${destination}/${assetName}-mobile.jpg`;
    await sharp(oriented).extract({ left, top: 0, width: cropWidth, height: size.height })
      .resize(1200, 1600, { fit: "cover", withoutEnlargement: true })
      .jpeg({ quality: 84, mozjpeg: true }).toFile(mobileFile);
    mobileSrc = "/" + mobileFile.replace(/^public\//, "");
    const mobile = await readFile(mobileFile);
    Object.assign(inventory.at(-1), { mobileOutput: mobileFile, mobileBytes: mobile.length, mobileSha256: hash(mobile) });
  }
  const { file: sourceFile, ...data } = selection;
  delete data.attribution;
  delete data.assetName;
  photos.push({
    ...data, src: "/" + output.replace(/^public\//, ""), mobileSrc,
    width: dimensions.width, height: dimensions.height,
    focal: data.focal || { x: 50, y: 50 },
    order: selected.indexOf(selection) + 1,
    source: `Owner-supplied photography / ${sourceFile}`,
  });
  Object.assign(inventory.at(-1), {
    output, optimizedBytes: optimized.length, optimizedSha256: hash(optimized),
  });
}
if (photos.length !== selected.length) throw new Error("A selected photograph is missing.");
photos.sort((a, b) => a.order - b.order);
await writeFile("content/property-photography.json", JSON.stringify(photos, null, 2) + "\n");
const report = {
  importedAt: new Date().toISOString(),
  sourceDescription: "Owner-designated hotel photographs in Downloads. Camera/file dates do not establish current physical condition.",
  categoryPolicy: "Owner says filename labels may be incorrect. Only visually matched Executive images receive a room category. Other new room shots appear in the general gallery only.",
  totalSourceFiles: inventory.length, selected: photos.length,
  sourceBytes: inventory.reduce((n, item) => n + item.bytes, 0),
  websiteBytes: inventory.reduce((n, item) => n + (item.optimizedBytes || 0) + (item.mobileBytes || 0), 0),
  inventory,
};
await writeFile(`${evidence}/source-audit.json`, JSON.stringify(report, null, 2) + "\n");
console.log({ sourceFiles: report.totalSourceFiles, curated: photos.length, websiteMB: +(report.websiteBytes / 1e6).toFixed(2) });
