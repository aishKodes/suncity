import { chromium } from "@playwright/test";
import { readFile, writeFile } from "node:fs/promises";

const origin = process.env.QA_BASE_URL || "http://localhost:3001";
const baseline = JSON.parse(
  await readFile("artifacts/photography/qa-report.json", "utf8"),
);
const names = (process.env.QA_VISUAL_NAMES || "home,story,contact,gallery,executive").split(",");
const cases = baseline.screenshots.filter((item) => item.path && names.includes(item.name));
const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHANNEL || "chrome",
});
const page = await browser.newPage();
const report = {
  testedAt: new Date().toISOString(),
  scope:
    "Final curated arrival photograph, responsive picture source, expanded gallery and Executive thumbnail strip; refresh affected compositions",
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
      clippedVenueControls: Array.from(document.querySelectorAll(".banquet-showcase .cinema-controls button")).filter((button) => {
        const bounds = button.getBoundingClientRect();
        return bounds.left < 0 || bounds.right > innerWidth + 1 || bounds.width < 44 || bounds.height < 44;
      }).map((button) => button.getAttribute("aria-label")),
    }));
    await page.screenshot({
      path: "artifacts/photography/" + item.file,
      type: "jpeg",
      quality: 80,
      fullPage: true,
    });
    if (item.name === "home")
      await page.screenshot({
        path: `artifacts/photography/screenshots/opening-${item.width}.jpg`,
        type: "jpeg",
        quality: 90,
      });
    report.screenshots.push({ ...item, ...details });
    if (item.name === "home" && process.env.QA_SKIP_HERO_STATES !== "1") {
      const hero = page.locator("[data-cinematic-hero]");
      for (let index = 0; index < 3; index++) {
        if (index) await hero.getByRole("button", { name: "Next hero photograph", exact: true }).click();
        await page.waitForTimeout(1650);
        await page.screenshot({
          path: `artifacts/photography/screenshots/hero-state-${index}-${item.width}.jpg`,
          type: "jpeg", quality: 88,
        });
      }
    }
    console.log(
      `${item.width} ${item.name}: ${details.overflow || details.brokenImages.length || details.pendingReveals || details.clippedVenueControls.length ? "FAIL" : "PASS"}`,
    );
  }
  await page.setViewportSize({ width: 390, height: 640 });
  await page.goto(origin, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Pause hero slideshow", exact: true }).click();
  const heroHeight = await page.locator("[data-cinematic-hero]").evaluate((el) => el.getBoundingClientRect().height);
  if (heroHeight > 641) throw new Error("Short mobile hero exceeds the viewport");
  await page.screenshot({ path: "artifacts/photography/screenshots/hero-short-mobile-390.jpg", type: "jpeg", quality: 90 });
} finally {
  await browser.close();
  report.failures = report.screenshots.filter(
    (item) => item.overflow || item.brokenImages.length || item.pendingReveals || item.clippedVenueControls.length,
  ).length;
  await writeFile(
    process.env.QA_VISUAL_REPORT || "artifacts/photography/visual-final.json",
    JSON.stringify(report, null, 2) + "\n",
  );
  if (report.failures || report.errors.length) process.exitCode = 1;
}
