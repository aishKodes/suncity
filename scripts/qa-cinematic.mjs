import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import * as cheerio from "cheerio";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { cinematicInteractions } from "./cinematic-interactions.mjs";

const origin = process.env.QA_BASE_URL || "http://localhost:3001";
const out = new URL(process.env.QA_ARTIFACT_DIR || "../artifacts/cinematic/", import.meta.url);
await mkdir(new URL("screenshots/", out), { recursive: true });
const report = {
  testedAt: new Date().toISOString(),
  origin,
  pages: [],
  links: [],
  legacy: [],
  screenshots: [],
  interactions: [],
  accessibility: [],
  errors: [],
};
const browser = await chromium.launch({
  headless: true,
  channel: process.env.PLAYWRIGHT_CHANNEL || "chrome",
});

async function test(name, run) {
  try {
    await run();
    report.interactions.push({ name, passed: true });
    console.log(`PASS ${name}`);
  } catch (error) {
    report.interactions.push({ name, passed: false, error: error.message });
    console.log(`FAIL ${name}: ${error.message}`);
  }
}

try {
  const sitemap = cheerio.load(
    await (await fetch(`${origin}/sitemap.xml`)).text(),
    { xmlMode: true },
  );
  const paths = sitemap("loc")
    .map((_, element) => new URL(sitemap(element).text()).pathname)
    .get();
  const documents = new Map();
  const internalLinks = new Set();
  for (const path of paths) {
    const response = await fetch(origin + path);
    const $ = cheerio.load(await response.text());
    const canonical = $("link[rel=canonical]").attr("href");
    const schemas = $("script[type='application/ld+json']")
      .toArray()
      .map((el) => {
        try {
          return JSON.parse($(el).text());
        } catch {
          return null;
        }
      });
    const entry = {
      path,
      status: response.status,
      title: $("title").text(),
      description: $("meta[name=description]").attr("content"),
      canonical,
      h1: $("h1").length,
      invalidSchema: schemas.some((value) => !value),
      campaignImages: $("img")
        .toArray()
        .filter((element) =>
          /\/images\/(latest|enhanced)\//.test(
            decodeURIComponent($(element).attr("src") || ""),
          ),
        ).length,
    };
    entry.passed =
      response.status === 200 &&
      !!entry.title &&
      !!entry.description &&
      canonical === `https://hotelthesuncity.com${path}` &&
      entry.h1 === 1 &&
      !entry.invalidSchema &&
      entry.campaignImages === 0;
    report.pages.push(entry);
    documents.set(path, $);
    $("a[href]").each((_, element) => {
      const href = $(element).attr("href");
      if (!href.startsWith("/") && !href.startsWith("#")) return;
      const url = new URL(href, origin + path);
      if (url.origin === origin) internalLinks.add(url.pathname + url.hash);
    });
  }
  for (const href of internalLinks) {
    const url = new URL(href, origin);
    const response = await fetch(origin + url.pathname, { redirect: "manual" });
    const $ = documents.get(url.pathname);
    const hashExists =
      !url.hash ||
      !!$?.(`[id="${decodeURIComponent(url.hash.slice(1))}"]`).length;
    report.links.push({
      href,
      status: response.status,
      hashExists,
      passed: [200, 308].includes(response.status) && hashExists,
    });
  }
  const inventory = JSON.parse(
    await readFile(
      new URL("../migration/old-site-content.json", import.meta.url),
      "utf8",
    ),
  );
  for (const legacy of inventory.pages) {
    const path = new URL(legacy.url).pathname;
    const response = await fetch(origin + path, { redirect: "manual" });
    const robots = response.headers.get("x-robots-tag");
    report.legacy.push({
      path,
      status: response.status,
      location: response.headers.get("location"),
      robots,
      passed:
        [200, 308, 410].includes(response.status) &&
        (response.status !== 410 || /noindex/.test(robots)),
    });
  }
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => report.errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" && !message.text().includes("503"))
      report.errors.push(message.text());
  });
  const major = [
    ["home", "/"],
    ["rooms", "/rooms/"],
    ["executive", "/booking/suite-room/"],
    ["premium", "/booking/double-premium-rooms/"],
    ["superior", "/booking/double-superior-rooms/"],
    ["non-ac", "/booking/non-ac-rooms/"],
    ["gather", "/our-services/"],
    ["banquet", "/our-services/banquet-hall-bhubaneswar/"],
    ["wedding", "/our-services/marriage-mandap-bhubaneswar/"],
    ["conference", "/our-services/conference-hall-bhubaneswar/"],
    ["dining", "/our-services/restaurant/"],
    ["gallery", "/gallery/"],
    ["story", "/about-us/"],
    ["city", "/near-by-tourists-attractions/"],
    ["contact", "/contact-us/"],
    ["policy", "/cancellation-policy/"],
    ["journal", "/news/"],
  ];
  for (const width of process.env.QA_SKIP_SWEEP === "1"
    ? []
    : [1440, 1920, 768, 390, 375]) {
    await page.setViewportSize({
      width,
      height: width > 1000 ? 1000 : width === 768 ? 1024 : 844,
    });
    for (const [name, path] of major) {
      await page.goto(origin + path, { waitUntil: "networkidle" });
      await page.evaluate(async () => {
        await document.fonts.ready;
        window.dispatchEvent(new Event("suncity:gallery-open"));
        const images = Array.from(document.images);
        images.forEach((image) => (image.loading = "eager"));
        await Promise.all(
          images.map((image) => image.decode().catch(() => {})),
        );
      });
      await page.evaluate(async () => {
        for (
          let y = 0;
          y < document.documentElement.scrollHeight;
          y += innerHeight * 0.7
        ) {
          scrollTo({ top: y, behavior: "instant" });
          await new Promise((resolve) => setTimeout(resolve, 80));
        }
        scrollTo({ top: 0, behavior: "instant" });
      });
      await page.waitForTimeout(900);
      const overflow = await page.evaluate(() => ({
        document: document.documentElement.scrollWidth,
        viewport: innerWidth,
      }));
      const broken = await page
        .locator("img")
        .evaluateAll((images) =>
          images
            .filter((image) => !image.complete || image.naturalWidth === 0)
            .map((image) => image.alt),
        );
      const filename = `${name}-${width}.jpg`;
      await page.screenshot({
        path: new URL(`screenshots/${filename}`, out).pathname,
        fullPage: true,
        type: "jpeg",
        quality: 80,
      });
      report.screenshots.push({
        name,
        path,
        width,
        file: `screenshots/${filename}`,
        overflow: overflow.document > overflow.viewport + 1,
        brokenImages: broken,
      });
      if (width === 1440 || width === 390) {
        const axe = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        report.accessibility.push({
          path,
          width,
          violations: axe.violations.map(
            ({ id, impact, description, nodes }) => ({
              id,
              impact,
              description,
              elements: nodes.map((n) => n.target),
            }),
          ),
        });
      }
      if (name === "home")
        await page.screenshot({
          path: new URL(`screenshots/opening-${width}.jpg`, out).pathname,
          type: "jpeg",
          quality: 90,
        });
      console.log(
        `${width} ${name}: overflow=${overflow.document > overflow.viewport + 1}, broken=${broken.length}`,
      );
    }
  }
  await cinematicInteractions({ page, context, origin, out, test, report });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin + "/", { waitUntil: "networkidle" });
  await test("Mobile menu opens, traps focus, and Escape returns focus", async () => {
    const opener = page.getByRole("button", { name: "Open menu", exact: true });
    await opener.click();
    await page
      .getByRole("dialog", { name: "Hotel navigation" })
      .waitFor({ state: "visible" });
    const focusInside = await page.evaluate(() =>
      document
        .querySelector("#site-navigation")
        ?.contains(document.activeElement),
    );
    assert.equal(focusInside, true);
    for (let i = 0; i < 15; i++) {
      await page.keyboard.press("Tab");
      assert.equal(
        await page.evaluate(() =>
          document
            .querySelector("#site-navigation")
            ?.contains(document.activeElement),
        ),
        true,
      );
    }
    await page.keyboard.press("Escape");
    assert.equal(await opener.getAttribute("aria-expanded"), "false");
    assert.equal(
      await opener.evaluate((el) => el === document.activeElement),
      true,
    );
  });
  await test("Mobile menu room navigation", async () => {
    await page.goto(origin + "/", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Open menu", exact: true }).click();
    await page
      .getByRole("dialog")
      .getByRole("link", { name: /01\s*Stay/ })
      .click();
    await page.waitForURL("**/rooms/");
    assert.equal(await page.locator("dialog[open]").count(), 0);
  });
  await page.goto(origin + "/gallery/", { waitUntil: "networkidle" });
  await test("Gallery category filter", async () => {
    await page.getByRole("button", { name: "Rooms", exact: true }).click();
    assert.equal(await page.locator(".photo-gallery figure").count(), 12);
    await page.getByRole("button", { name: "Explore more photographs", exact: true }).click();
    assert.equal(await page.locator(".photo-gallery figure").count(), 15);
  });
  await test("Gallery fullscreen, keyboard navigation, Escape and focus return", async () => {
    const button = page.getByRole("button", {
      name: /^View Double Executive Room with a double bed/,
    });
    await button.click();
    const dialog = page.getByRole("dialog", { name: "Rooms gallery" });
    await dialog.waitFor({ state: "visible" });
    await page.waitForTimeout(350);
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(500);
    assert.match(
      await dialog.locator(".yarl__counter").textContent(),
      /2\s*\/\s*15/,
      "Keyboard next photograph",
    );
    await page.keyboard.press("ArrowLeft");
    await page.waitForTimeout(500);
    assert.match(
      await dialog.locator(".yarl__counter").textContent(),
      /1\s*\/\s*15/,
    );
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    assert.equal(
      await button.evaluate((el) => el === document.activeElement),
      true,
    );
  });
  await test("Room detail fullscreen gallery and truthful SwiftBook handoff", async () => {
    await page.goto(origin + "/booking/suite-room/", {
      waitUntil: "networkidle",
    });
    assert.match(
      await page.locator(".room-reservation a.button").getAttribute("href"),
      /propertyId=542NTxZzw7UwD5UPzfqsH1n1KziMEpuaE0OTg=/,
    );
    await page.locator(".room-gallery__primary").click();
    await page
      .getByRole("dialog", { name: "Double Executive Room", exact: true })
      .waitFor();
    await page.waitForTimeout(350);
    assert.equal(
      await page.locator(".suncity-lightbox[role=dialog]").count(),
      1,
    );
    await page.keyboard.press("Escape");
    await page.locator(".suncity-lightbox").waitFor({ state: "hidden" });
  });
  await test("Unverified WhatsApp links are omitted", async () => {
    assert.equal(await page.locator("a[href*='wa.me']").count(), 0);
  });
  await test("Contact form displays failed delivery and preserves enquiry for email", async () => {
    await page.goto(origin + "/contact-us/", { waitUntil: "networkidle" });
    await page.locator("input[name=name]").fill("QA Guest");
    await page.locator("input[name=phone]").fill("9999999999");
    await page
      .locator("select[name=subject]")
      .selectOption({ label: "Room booking" });
    await page
      .locator("textarea[name=message]")
      .fill("Local QA only — no external message.");
    await page.waitForTimeout(1600);
    await page
      .getByRole("button", { name: "Send enquiry", exact: true })
      .click();
    await page.getByRole("status").waitFor();
    assert.match(
      await page.getByRole("status").textContent(),
      /could not be delivered|could not send/,
    );
    const fallback = page.getByRole("link", {
      name: "Open this enquiry in your email app",
    });
    assert.match(await fallback.getAttribute("href"), /Local%20QA/);
  });
  await test("Event form rejects past dates in the browser", async () => {
    await page.goto(
      origin + "/our-services/banquet-hall-bhubaneswar/#enquire",
      { waitUntil: "networkidle" },
    );
    const input = page.locator("input[name=preferredDate]");
    await input.fill("2020-01-01");
    assert.equal(
      await input.evaluate((el) => el.validity.rangeUnderflow),
      true,
    );
  });
  await test("Reduced motion uses static solar geometry", async () => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(origin + "/", { waitUntil: "networkidle" });
    assert.equal(
      await page.evaluate(
        () => getComputedStyle(document.documentElement).scrollBehavior,
      ),
      "auto",
    );
  });
  const api = async (payload) => {
    const r = await fetch(origin + "/api/enquiries/", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    return r.status;
  };
  const future = new Date(Date.now() + 86400000 * 5).toISOString().slice(0, 10);
  const payload = {
    name: "QA Guest",
    phone: "9999999999",
    email: "qa@example.com",
    eventType: "Meeting",
    expectedGuests: 10,
    preferredDate: future,
    companyWebsite: "",
    message: "Local test",
    startedAt: Date.now() - 5000,
  };
  for (const [name, value, status] of [
    ["Valid enquiry without delivery connection", payload, 503],
    ["Invalid required fields", {}, 400],
    ["Honeypot rejection", { ...payload, companyWebsite: "spam.example" }, 400],
    [
      "Fast submission rejection",
      { ...payload, startedAt: Date.now() + 1000 },
      429,
    ],
    [
      "Past event date rejection",
      { ...payload, preferredDate: "2020-01-01" },
      400,
    ],
  ])
    await test(name, async () => assert.equal(await api(value), status));
} catch (error) {
  report.errors.push(error.stack || error.message);
  throw error;
} finally {
  await browser.close();
  report.summary = {
    pages: report.pages.length,
    pageFailures: report.pages.filter((x) => !x.passed).length,
    internalLinks: report.links.length,
    linkFailures: report.links.filter((x) => !x.passed).length,
    legacy: report.legacy.length,
    legacyFailures: report.legacy.filter((x) => !x.passed).length,
    statusCounts: report.legacy.reduce(
      (counts, x) => ((counts[x.status] = (counts[x.status] || 0) + 1), counts),
      {},
    ),
    screenshots: report.screenshots.length,
    layoutFailures: report.screenshots.filter(
      (x) => x.overflow || x.brokenImages.length,
    ).length,
    interactionFailures: report.interactions.filter((x) => !x.passed).length,
    accessibilityViolations: report.accessibility.reduce(
      (sum, x) => sum + x.violations.length,
      0,
    ),
    browserErrors: report.errors.length,
  };
  await writeFile(
    new URL(process.env.QA_REPORT_FILE || "qa-report.json", out),
    JSON.stringify(report, null, 2) + "\n",
  );
  console.log(JSON.stringify(report.summary, null, 2));
  if (
    report.summary.pageFailures ||
    report.summary.linkFailures ||
    report.summary.legacyFailures ||
    report.summary.layoutFailures ||
    report.summary.interactionFailures ||
    report.summary.accessibilityViolations ||
    report.summary.browserErrors
  )
    process.exitCode = 1;
}
