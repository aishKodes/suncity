import { chromium } from "@playwright/test";
import { readFile, writeFile } from "node:fs/promises";

const origin = process.env.QA_BASE_URL || "http://localhost:3001";
const baseline = JSON.parse(
  await readFile("artifacts/cinematic/qa-visual-sweep.json", "utf8"),
);
const cases = baseline.screenshots.filter((item) => item.path);
const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHANNEL || "chrome",
});
const page = await browser.newPage();
const report = {
  testedAt: new Date().toISOString(),
  scope:
    "Final font and initial-caption refinements; refresh the same full-page visual cases",
  screenshots: [],
  errors: [],
};
page.on("pageerror", (error) => report.errors.push(error.message));
try {
  for (const item of cases) {
    await page.setViewportSize({
      width: item.width,
      height: item.width > 1000 ? 1000 : item.width === 768 ? 1024 : 844,
    });
    await page.goto(origin + item.path, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      await document.fonts.ready;
      window.dispatchEvent(new Event("suncity:gallery-open"));
      for (const image of document.images) image.loading = "eager";
      await Promise.all(
        Array.from(document.images, (image) => image.decode().catch(() => {})),
      );
      for (const element of document.querySelectorAll("[data-image-reveal]")) {
        element.scrollIntoView({ block: "center", behavior: "instant" });
        await new Promise((resolve) => setTimeout(resolve, 70));
      }
      const firstStory = document.querySelector('[data-story-step="0"]');
      if (firstStory) {
        firstStory.scrollIntoView({ block: "center", behavior: "instant" });
        await new Promise((resolve) => setTimeout(resolve, 70));
      }
      scrollTo({ top: 0, behavior: "instant" });
    });
    await page.waitForTimeout(1250);
    const details = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > innerWidth + 1,
      brokenImages: Array.from(document.images)
        .filter((img) => !img.complete || !img.naturalWidth)
        .map((img) => img.alt),
      pendingReveals: document.querySelectorAll('[data-reveal-pending="true"]')
        .length,
    }));
    await page.screenshot({
      path: "artifacts/cinematic/" + item.file,
      type: "jpeg",
      quality: 80,
      fullPage: true,
    });
    if (item.name === "home")
      await page.screenshot({
        path: `artifacts/cinematic/screenshots/opening-${item.width}.jpg`,
        type: "jpeg",
        quality: 90,
      });
    report.screenshots.push({ ...item, ...details });
    console.log(
      `${item.width} ${item.name}: ${details.overflow || details.brokenImages.length || details.pendingReveals ? "FAIL" : "PASS"}`,
    );
  }
} finally {
  await browser.close();
  report.failures = report.screenshots.filter(
    (item) => item.overflow || item.brokenImages.length || item.pendingReveals,
  ).length;
  await writeFile(
    "artifacts/cinematic/visual-final-fonts.json",
    JSON.stringify(report, null, 2) + "\n",
  );
  if (report.failures || report.errors.length) process.exitCode = 1;
}
