import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const origin = process.env.QA_BASE_URL || "http://localhost:3001";
const audit = JSON.parse(await readFile("artifacts/photography/source-audit.json", "utf8"));
const report = { checkedAt: new Date().toISOString(), assets: [], responsive: [], accessibility: [], checks: [], errors: [] };
for (const item of audit.inventory.filter((item) => item.selected)) {
  for (const [file, expected] of [[item.output, item.optimizedSha256], [item.mobileOutput, item.mobileSha256]]) {
    if (!file) continue;
    const response = await fetch(origin + file.replace(/^public/, ""));
    const bytes = Buffer.from(await response.arrayBuffer());
    const passed = response.status === 200 && createHash("sha256").update(bytes).digest("hex") === expected;
    report.assets.push({ file, passed });
  }
}

const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 1000 }, deviceScaleFactor: 2 });
    const page = await context.newPage();
    page.on("pageerror", (error) => report.errors.push(error.message));
    await page.goto(origin, { waitUntil: "networkidle" });
    const src = await page.locator("[data-cinematic-hero] .is-current img").evaluate((image) => image.currentSrc);
    assert.equal(src.includes("reception-arrival-mobile.jpg"), width === 390);
    report.responsive.push({ width, source: src, passed: true });
    for (const route of ["/", "/gallery/"]) {
      if (route !== "/") await page.goto(origin + route, { waitUntil: "networkidle" });
      const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
      report.accessibility.push({ width, route, violations: result.violations });
    }
    if (width === 390) {
      for (const expected of [24, 36, 37]) {
        const previous = await page.locator(".photo-gallery figure").count();
        await page.getByRole("button", { name: "Explore more photographs", exact: true }).click();
        assert.equal(await page.locator(".photo-gallery figure").count(), expected);
        assert.equal(await page.locator(".photo-gallery .photo-button").nth(previous).evaluate((el) => el === document.activeElement), true);
      }
      report.checks.push({ name: "Complete 37-photo collection expands in batches and focuses newly revealed content", passed: true });
      const unknown = audit.inventory.filter((item) => item.selected && /category unconfirmed|category-specific room album|labels are unreliable/i.test(item.attribution || ""));
      for (const route of ["/booking/suite-room/", "/booking/double-premium-rooms/", "/booking/double-superior-rooms/", "/booking/non-ac-rooms/"]) {
        const html = (await (await fetch(origin + route)).text()).replace(/%2f/gi, "/");
        for (const photo of unknown) assert.equal(html.includes(photo.output.replace(/^public/, "")), false);
      }
      report.checks.push({ name: "Unattributed room photos stay out of all four category pages", passed: true });
    }
    await context.close();
  }
} catch (error) {
  report.errors.push(error.stack || error.message);
} finally {
  await browser.close();
}
report.failures = report.assets.filter((item) => !item.passed).length + report.errors.length + report.accessibility.reduce((n, item) => n + item.violations.length, 0);
await writeFile("artifacts/photography/photography-checks.json", JSON.stringify(report, null, 2) + "\n");
console.log({ assets: report.assets.length, responsive: report.responsive.length, accessibilityViews: report.accessibility.length, failures: report.failures });
if (report.failures) process.exitCode = 1;
