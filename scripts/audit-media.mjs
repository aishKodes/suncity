import sharp from "sharp";
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";

const root = new URL("../", import.meta.url);
async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((entry) =>
        entry.isDirectory()
          ? walk(path.join(directory, entry.name))
          : path.join(directory, entry.name),
      ),
    )
  ).flat();
}
const roots = [
  "public/images/originals",
  "public/images/property",
  "public/images/latest",
  "public/images/enhanced",
  "assets",
  "assets-source",
];
const inventory = [];
function categoryFor(file) {
  if (/bathroom/i.test(file)) return "bathroom";
  if (/room|executive|superior|premium|non-ac/i.test(file)) return "room";
  if (/reception|arrival|entrance/i.test(file)) return "reception";
  if (/banquet|wedding|conference|party|celebration/i.test(file))
    return "events";
  if (/dining|restaurant|food/i.test(file)) return "dining";
  if (/exterior|hero-dusk/i.test(file)) return "exterior";
  if (/sun-emblem|logo|branding/i.test(file)) return "branding";
  if (/corridor|buddha|stairwell/i.test(file)) return "architecture";
  return "unclassified campaign artwork";
}
for (const folder of roots) {
  for (const file of await walk(new URL(folder + "/", root).pathname)) {
    if (!/\.(jpe?g|png|webp|avif)$/i.test(file)) continue;
    const bytes = await readFile(file);
    const meta = await sharp(bytes).metadata();
    const relative = path.relative(root.pathname, file);
    inventory.push({
      file: relative,
      width: meta.width,
      height: meta.height,
      aspect: Number((meta.width / meta.height).toFixed(3)),
      bytes: bytes.length,
      sha256: createHash("sha256").update(bytes).digest("hex"),
      classification: relative.includes("recovered-unverified")
        ? "IDENTITY_UNCONFIRMED"
        : relative.startsWith("public/images/property")
          ? "OWNER_SUPPLIED_PHOTOGRAPHY"
        : relative.startsWith("public/images/originals")
          ? "ORIGINAL_HOTEL_SITE"
          : relative.includes("latest") || relative.startsWith("assets/")
            ? "GENERATED_OR_UNVERIFIED_CAMPAIGN"
            : "GENERATED_DERIVATIVE",
      category: categoryFor(relative),
      use: relative.startsWith("public/images/property")
        ? "Curated owner-supplied photograph; category attribution recorded in source audit"
        : relative.startsWith("public/images/originals")
        ? "Eligible only when category/identity is established"
        : "Archived; not referenced by the redesigned pages",
    });
  }
}
const hashes = new Map();
for (const item of inventory) {
  const group = hashes.get(item.sha256) || [];
  group.push(item.file);
  hashes.set(item.sha256, group);
}
const duplicates = [...hashes.values()].filter((group) => group.length > 1);
await mkdir(new URL("../artifacts/cinematic/", import.meta.url), {
  recursive: true,
});
await writeFile(
  new URL("../artifacts/cinematic/media-audit.json", import.meta.url),
  JSON.stringify(
    {
      auditedAt: new Date().toISOString(),
      inventory,
      exactDuplicates: duplicates,
    },
    null,
    2,
  ) + "\n",
);
console.log({
  files: inventory.length,
  originals: inventory.filter(
    (item) => item.classification === "ORIGINAL_HOTEL_SITE",
  ).length,
  duplicateGroups: duplicates.length,
});
