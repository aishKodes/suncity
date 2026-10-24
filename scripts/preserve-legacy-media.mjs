import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import sharp from "sharp";

// Preserve existing image backlinks without treating archived imagery as verified facilities.
const root = new URL("../", import.meta.url).pathname;
const inventory = JSON.parse(
  await readFile(path.join(root, "migration/old-site-content.json"), "utf8"),
);
const sources = [
  ...new Set(
    inventory.pages
      .flatMap((page) => (page.images || []).map((image) => image.url))
      .filter((url) =>
        url?.startsWith("https://hotelthesuncity.com/wp-content/uploads/"),
      ),
  ),
].sort();
const download = process.argv.includes("--download");
const unavailable = new Set(
  JSON.parse(
    await readFile(
      path.join(root, "migration/legacy-media-unavailable.json"),
      "utf8",
    ),
  ).urls,
);
const base = process.env.QA_BASE_URL;
const records = [];
let cursor = 0;
async function worker() {
  while (cursor < sources.length) {
    const source = sources[cursor++];
    const url = new URL(source);
    const file = path.resolve(
      root,
      "public",
      decodeURIComponent(url.pathname).slice(1),
    );
    if (!file.startsWith(path.join(root, "public/wp-content/uploads/")))
      throw Error("Invalid legacy media path");
    const record = { source, path: url.pathname, archiveOnly: true };
    if (unavailable.has(source)) {
      Object.assign(record, {
        previouslyUnavailable: true,
        upstreamStatus: 404,
        passed: true,
      });
      if (base) {
        const response = await fetch(new URL(url.pathname, base));
        record.status = response.status;
        record.passed = response.status === 404;
      }
      records.push(record);
      continue;
    }
    try {
      let bytes;
      try {
        bytes = await readFile(file);
      } catch (error) {
        if (error.code !== "ENOENT" || !download) throw error;
        const response = await fetch(source, {
          signal: AbortSignal.timeout(20000),
        });
        if (
          !response.ok ||
          !response.headers.get("content-type")?.startsWith("image/")
        )
          throw Error(
            `Upstream ${response.status} / ${response.headers.get("content-type")}`,
          );
        bytes = Buffer.from(await response.arrayBuffer());
        if (bytes.length > 10 * 1024 * 1024)
          throw Error("Image exceeds archive size limit");
        await sharp(bytes).metadata();
        await mkdir(path.dirname(file), { recursive: true });
        await writeFile(file, bytes);
      }
      const meta = await sharp(bytes).metadata();
      Object.assign(record, {
        bytes: bytes.length,
        width: meta.width,
        height: meta.height,
        sha256: createHash("sha256").update(bytes).digest("hex"),
        passed: true,
      });
      if (base) {
        const response = await fetch(new URL(url.pathname, base));
        const delivered = Buffer.from(await response.arrayBuffer());
        record.status = response.status;
        record.passed =
          response.status === 200 &&
          createHash("sha256").update(delivered).digest("hex") ===
            record.sha256;
      }
    } catch (error) {
      record.passed = false;
      record.error = error.message;
    }
    records.push(record);
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
records.sort((a, b) => a.path.localeCompare(b.path));
const report = {
  checkedAt: new Date().toISOString(),
  download,
  origin: base || null,
  scope:
    "Exact media URLs observed in the 101-page legacy crawl; no new facilities claims",
  total: records.length,
  preserved: records.filter((record) => record.sha256).length,
  previouslyUnavailable: records.filter(
    (record) => record.previouslyUnavailable,
  ).length,
  bytes: records.reduce((sum, item) => sum + (item.bytes || 0), 0),
  failures: records.filter((record) => !record.passed).length,
  records,
};
await mkdir(path.join(root, "artifacts/cinematic"), { recursive: true });
await writeFile(
  path.join(root, "artifacts/cinematic/legacy-media-report.json"),
  JSON.stringify(report, null, 2) + "\n",
);
console.log({
  total: report.total,
  preserved: report.preserved,
  previouslyUnavailable: report.previouslyUnavailable,
  bytes: report.bytes,
  failures: report.failures,
  failed: records.filter((record) => !record.passed),
});
if (report.failures) process.exitCode = 1;
