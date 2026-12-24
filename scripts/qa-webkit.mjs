import { webkit } from "@playwright/test";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";

const artifactPath = process.env.QA_OUTPUT_PATH || "artifacts/manager-review";
await mkdir(artifactPath + "/screenshots", { recursive: true });
const origin = process.env.QA_BASE_URL || "http://localhost:3001";
const browser = await webkit.launch();
const report = {
  testedAt: new Date().toISOString(),
  engine: "WebKit",
  version: browser.version(),
  checks: [],
  errors: [],
  screenshots: [],
};
async function test(name, fn) {
  try {
    await fn();
    report.checks.push({ name, passed: true });
  } catch (error) {
    report.checks.push({ name, passed: false, error: error.message });
  }
}
try {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: width === 390 ? 844 : 1000 },
      hasTouch: width === 390,
      isMobile: width === 390,
    });
    const page = await context.newPage();
    page.on("pageerror", (error) => report.errors.push(error.message));
    const capture = async (name) => {
      const file = `screenshots/webkit-${name}-${width}.jpg`;
      await page.screenshot({
        path: `${artifactPath}/${file}`,
        type: "jpeg",
        quality: 85,
      });
      report.screenshots.push(file);
    };
    await test(`${width}: hero autoplay and manual pause`, async () => {
      await page.goto(origin + "/", { waitUntil: "networkidle" });
      await page.waitForTimeout(7000);
      assert.equal(
        await page
          .locator("[data-cinematic-hero]")
          .getAttribute("data-active-slide"),
        "1",
      );
      await page
        .getByRole("button", { name: "Next hero photograph", exact: true })
        .click();
      await page.waitForTimeout(1600);
      assert.equal(
        await page
          .locator("[data-cinematic-hero]")
          .getAttribute("data-active-slide"),
        "2",
      );
      assert.equal(
        await page
          .locator("[data-cinematic-hero]")
          .getAttribute("data-running"),
        "false",
      );
      await capture("hero");
    });
    await test(`${width}: room navigation and opening`, async () => {
      await page.goto(origin + "/rooms/", { waitUntil: "networkidle" });
      await page
        .getByRole("button", { name: "Next room category", exact: true })
        .click();
      await page.waitForTimeout(800);
      assert.equal(
        await page.locator(".room-showcase").getAttribute("data-selected-room"),
        "1",
      );
      await page.goto(origin + "/booking/suite-room/", {
        waitUntil: "networkidle",
      });
      await capture("room");
      await page.locator(".room-gallery__primary").click();
      await page.getByRole("dialog").waitFor();
    });
    await test(`${width}: viewer zoom, counter, keyboard containment and focus return`, async () => {
      const dialog = page.getByRole("dialog");
      await dialog
        .getByRole("button", { name: "Zoom in", exact: true })
        .click();
      await page.waitForTimeout(400);
      assert.ok(Number(await dialog.getAttribute("data-zoom")) > 1);
      await capture("viewer");
      await dialog
        .getByRole("button", { name: "Zoom out", exact: true })
        .click();
      await page.keyboard.press("ArrowRight");
      await page.waitForTimeout(500);
      assert.match(
        await dialog.locator(".yarl__counter").textContent(),
        /2\s*\/\s*6/,
      );
      for (let i = 0; i < 20; i++) {
        await page.keyboard.press("Tab");
        assert.equal(
          await page.evaluate(() =>
            document
              .querySelector(".suncity-lightbox")
              ?.contains(document.activeElement),
          ),
          true,
        );
      }
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      assert.equal(
        await page
          .locator(".room-gallery__primary")
          .evaluate((el) => el === document.activeElement),
        true,
      );
    });
    if (width === 390)
      await test("390: mobile navigation opens and restores focus", async () => {
        await page
          .getByRole("button", { name: "Open menu", exact: true })
          .click();
        await page.getByRole("dialog", { name: "Hotel navigation" }).waitFor();
        await page.waitForTimeout(650);
        await capture("menu");
        await page.keyboard.press("Escape");
        assert.equal(
          await page
            .getByRole("button", { name: "Open menu", exact: true })
            .evaluate((el) => el === document.activeElement),
          true,
        );
      });
    await context.close();
  }
} finally {
  await browser.close();
  await writeFile(
    `${artifactPath}/webkit-report.json`,
    JSON.stringify(report, null, 2) + "\n",
  );
  console.log(report);
  if (report.errors.length || report.checks.some((check) => !check.passed))
    process.exitCode = 1;
}
