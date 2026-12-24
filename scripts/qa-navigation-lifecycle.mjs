import { chromium, webkit } from "@playwright/test";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";

const origin = process.env.QA_BASE_URL || "http://localhost:3001";
const report = { testedAt: new Date().toISOString(), checks: [], errors: [] };
for (const [engine, launcher, options] of [
  ["Chrome", chromium, { channel: "chrome" }],
  ["WebKit", webkit, {}],
]) {
  const browser = await launcher.launch(options);
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  page.on("pageerror", (error) => report.errors.push(error.message));
  async function test(name, fn) {
    try {
      await fn();
      report.checks.push({ engine, name, passed: true });
    } catch (error) {
      report.checks.push({ engine, name, passed: false, error: error.message });
    }
  }
  try {
    await test("Opening navigation persistently pauses background photography", async () => {
      await page.goto(origin + "/", { waitUntil: "networkidle" });
      await page.waitForFunction(
        () =>
          document.querySelector("[data-cinematic-hero]")?.dataset.running ===
          "true",
      );
      await page
        .getByRole("button", { name: "Open menu", exact: true })
        .click();
      await page.getByRole("dialog", { name: "Hotel navigation" }).waitFor();
      assert.equal(
        await page
          .locator("[data-cinematic-hero]")
          .getAttribute("data-running"),
        "false",
      );
      await page.keyboard.press("Escape");
      await page.getByRole("dialog").waitFor({ state: "hidden" });
      assert.equal(
        await page
          .locator("[data-cinematic-hero]")
          .getAttribute("data-running"),
        "false",
      );
    });
    await test("Browser Back closes the old album and Forward does not reopen it", async () => {
      await page.goto(origin + "/rooms/", { waitUntil: "networkidle" });
      await page
        .locator(".room-showcase__information a.text-link")
        .first()
        .click();
      await page.waitForURL("**/booking/double-premium-rooms/");
      await page.locator(".room-gallery__primary").click();
      await page.getByRole("dialog").waitFor();
      await page.waitForTimeout(350);
      await page.goBack();
      await page.waitForURL("**/rooms/");
      await page.locator(".suncity-lightbox").waitFor({ state: "hidden" });
      assert.notEqual(
        await page
          .locator("body")
          .evaluate((el) => getComputedStyle(el).overflow),
        "hidden",
      );
      await page.goForward();
      await page.waitForURL("**/booking/double-premium-rooms/");
      assert.equal(await page.locator(".suncity-lightbox").count(), 0);
    });
  } finally {
    await browser.close();
  }
}
await mkdir("artifacts/manager-review", { recursive: true });
await writeFile(
  "artifacts/manager-review/navigation-lifecycle-report.json",
  JSON.stringify(report, null, 2) + "\n",
);
console.log(report);
if (report.errors.length || report.checks.some((check) => !check.passed))
  process.exitCode = 1;
