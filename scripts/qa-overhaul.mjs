import { chromium, webkit } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { load } from "cheerio";
import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import assert from "node:assert/strict";
import sharp from "sharp";
const origin = process.env.QA_BASE_URL || "http://localhost:3001";
const out = "artifacts/manager-review";
await mkdir(out + "/screenshots", { recursive: true });
const report = {
  testedAt: new Date().toISOString(),
  origin,
  pages: [],
  links: [],
  legacy: [],
  images: [],
  screenshots: [],
  accessibility: [],
  interactions: [],
  errors: [],
};
const venuePhotos = JSON.parse(
  await readFile("content/venue-photography.json"),
);
const photos = [
  ...JSON.parse(await readFile("content/guest-photography.json")),
  ...JSON.parse(await readFile("content/management-photography.json")),
  ...JSON.parse(await readFile("content/property-photography.json")),
  ...JSON.parse(await readFile("content/expanded-photography.json")),
];
const retiredVenues = [
  "/images/originals/banquet/",
  "/images/enhanced/banquet/",
  ...photos
    .filter((photo) => photo.category === "Gatherings")
    .flatMap((photo) => [photo.src, photo.mobileSrc].filter(Boolean)),
];
assert.equal(venuePhotos.length, 10);
const registry = [
  ...venuePhotos,
  ...photos,
  { src: "/images/rooms/premium-bed.webp", width: 2560, height: 1707 },
  { src: "/images/rooms/standard-non-ac.webp", width: 853, height: 550 },
  {
    src: "/images/originals/rooms/double-superior-alt.jpg",
    width: 420,
    height: 280,
  },
  { src: "/images/originals/rooms/non-ac-main.jpg", width: 1102, height: 582 },
];
assert.equal(
  new Set(registry.map((x) => x.src)).size,
  107 + venuePhotos.length,
);
for (const photo of registry) {
  const r = await fetch(origin + photo.src);
  const bytes = Buffer.from(await r.arrayBuffer());
  const m = await sharp(bytes).metadata();
  report.images.push({
    src: photo.src,
    status: r.status,
    width: m.width,
    height: m.height,
    passed: r.ok && m.width === photo.width && m.height === photo.height,
  });
}
const sitemap = load(await (await fetch(origin + "/sitemap.xml")).text(), {
  xmlMode: true,
});
const paths = sitemap("loc")
  .toArray()
  .map((el) => new URL(sitemap(el).text()).pathname);
const documents = new Map(),
  links = new Set();
for (const path of paths) {
  const r = await fetch(origin + path);
  const html = await r.text();
  for (const src of retiredVenues)
    assert.ok(
      !html.includes(src) && !html.includes(encodeURIComponent(src)),
      path + " includes an old event photo " + src,
    );
  const $ = load(html);
  assert.doesNotMatch($("body").text(), /(?<!Group )General Manager/i, path);
  documents.set(path, $);
  const footer = $("footer");
  for (const text of [
    "0674 2470355",
    "+91 99378 29504",
    "reservationhotelsuncity@gmail.com",
    "Group General Manager",
    "ggmsuncity@gmail.com",
  ])
    assert.ok(footer.text().includes(text), path + " missing " + text);
  $('a[href^="tel:"]').each((_, el) =>
    assert.equal($(el).attr("href"), "tel:+919937829504", path),
  );
  $('a[href*="wa.me/"]').each((_, el) =>
    assert.equal(new URL($(el).attr("href")).pathname, "/919937829504", path),
  );
  $('a[href^="mailto:"]').each((_, el) =>
    assert.match(
      $(el).attr("href"),
      /^mailto:(reservationhotelsuncity|ggmsuncity)@gmail\.com(\?|$)/,
      path,
    ),
  );
  const canonical = $("link[rel=canonical]").attr("href");
  const schema = $('script[type="application/ld+json"]')
    .toArray()
    .map((el) => {
      try {
        return JSON.parse($(el).text());
      } catch {
        return null;
      }
    });
  report.pages.push({
    path,
    status: r.status,
    canonical,
    passed:
      r.status === 200 &&
      $("h1").length === 1 &&
      !!$("title").text() &&
      !!$("meta[name=description]").attr("content") &&
      canonical === `https://hotelthesuncity.com${path}` &&
      !schema.some((x) => !x),
  });
  $("a[href]").each((_, el) => {
    const href = $(el).attr("href");
    if (href.startsWith("/") || href.startsWith("#")) {
      const u = new URL(href, origin + path);
      links.add(u.pathname + u.hash);
    }
  });
}
for (const href of links) {
  const u = new URL(href, origin);
  const r = await fetch(origin + u.pathname, { redirect: "manual" });
  report.links.push({
    href,
    status: r.status,
    passed:
      [200, 308].includes(r.status) &&
      (!u.hash ||
        !!documents.get(u.pathname)?.(
          `[id="${decodeURIComponent(u.hash.slice(1))}"]`,
        ).length),
  });
}
const legacy = JSON.parse(await readFile("migration/old-site-content.json"));
for (const p of legacy.pages) {
  const path = new URL(p.url).pathname;
  const r = await fetch(origin + path, { redirect: "manual" });
  report.legacy.push({
    path,
    status: r.status,
    location: r.headers.get("location"),
    passed:
      [200, 308, 410].includes(r.status) &&
      (r.status !== 410 || /noindex/.test(r.headers.get("x-robots-tag"))),
  });
}
const b = await chromium.launch({ channel: "chrome" });
const context = await b.newContext({ viewport: { width: 1440, height: 1000 } });
const p = await context.newPage();
p.setDefaultTimeout(10000);
p.on("pageerror", (e) => report.errors.push(e.message));
async function test(name, fn) {
  try {
    await fn();
    report.interactions.push({ name, passed: true });
    console.log("PASS", name);
  } catch (e) {
    report.interactions.push({ name, passed: false, error: e.message });
    console.log("FAIL", name, e.message.slice(0, 300));
    await p.keyboard.press("Escape").catch(() => {});
  }
}
async function capture(name, full = false) {
  await p.screenshot({
    path: `${out}/screenshots/${name}.jpg`,
    type: "jpeg",
    quality: 82,
    fullPage: full,
    // Anchor the fixed phone toolbar to the bottom of a stitched full-length screenshot.
    style: full ? ".mobile-cta { position:static !important }" : undefined,
  });
}
const cases = [
  ["home", "/"],
  ["rooms", "/rooms/"],
  ["tours", "/sightseeing-tours/"],
  ["package", "/sightseeing-tours/bhubaneswar/"],
  ["reviews", "/guest-reviews/"],
  ["business", "/business-hotel-in-bhubaneswar/"],
  ["executive", "/booking/suite-room/"],
  ["premium", "/booking/double-premium-rooms/"],
  ["superior", "/booking/double-superior-rooms/"],
  ["non-ac", "/booking/non-ac-rooms/"],
  ["services", "/our-services/"],
  ["banquet", "/our-services/banquet-hall-bhubaneswar/"],
  ["weddings", "/our-services/marriage-mandap-bhubaneswar/"],
  ["conference", "/our-services/conference-hall-bhubaneswar/"],
  ["dining", "/our-services/restaurant/"],
  ["gallery", "/gallery/"],
  ["about", "/about-us/"],
  ["destination", "/near-by-tourists-attractions/"],
  ["contact", "/contact-us/"],
  ["policies", "/cancellation-policy/"],
  ["journal", "/news/"],
];
try {
  if (process.env.QA_SKIP_SWEEP !== "1")
    for (const width of (process.env.QA_WIDTHS || "1440,1920,768,390,375")
      .split(",")
      .map(Number)) {
      await p.setViewportSize({
        width,
        height: width === 768 ? 1024 : width < 700 ? 844 : 1000,
      });
      for (const [name, path] of cases.filter(
        ([name]) =>
          !process.env.QA_SWEEP_NAMES ||
          process.env.QA_SWEEP_NAMES.split(",").includes(name),
      )) {
        await p.goto(origin + path, { waitUntil: "networkidle" });
        await p.evaluate(async () => {
          await document.fonts.ready;
          window.dispatchEvent(new Event("suncity:gallery-open"));
          for (const image of document.images) image.loading = "eager";
          await Promise.all(
            Array.from(document.images, (i) => i.decode().catch(() => {})),
          );
          for (const el of document.querySelectorAll("[data-image-reveal]")) {
            el.scrollIntoView({ behavior: "instant", block: "center" });
            await new Promise((r) => setTimeout(r, 50));
          }
          scrollTo({ top: 0, behavior: "instant" });
        });
        await p.waitForTimeout(540);
        const details = await p.evaluate(() => ({
          overflow: document.documentElement.scrollWidth > innerWidth + 1,
          broken: [...document.images]
            .filter((i) => !i.complete || !i.naturalWidth)
            .map((i) => i.src),
        }));
        const file = `${name}-${width}`;
        await capture(file, true);
        report.screenshots.push({
          name,
          path,
          width,
          file: `screenshots/${file}.jpg`,
          ...details,
        });
        if (width === 1440 || width === 390) {
          const axe = await new AxeBuilder({ page: p })
            .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
            .analyze();
          report.accessibility.push({
            path,
            width,
            violations: axe.violations.map((v) => ({
              id: v.id,
              impact: v.impact,
              nodes: v.nodes.map((n) => n.target),
            })),
          });
        }
        if (name === "home") await capture(`opening-${width}`);
        console.log(
          width,
          name,
          details.overflow || details.broken.length ? "FAIL" : "PASS",
        );
      }
    }
  await p.setViewportSize({ width: 1440, height: 1000 });
  if (process.env.QA_SWEEP_ONLY !== "1") {
    await test("Hero loads current plus adjacent, autoplays, and manual input persistently pauses", async () => {
      await p.goto(origin, { waitUntil: "networkidle" });
      const hero = p.locator("[data-cinematic-hero]");
      assert.equal(await hero.locator(".cinema__frame").count(), 2);
      await p.waitForFunction(
        () =>
          document.querySelector("[data-cinematic-hero]").dataset
            .activeSlide === "1",
        { timeout: 12000 },
      );
      await hero
        .getByRole("button", { name: "Next hero photograph", exact: true })
        .click();
      await p.waitForFunction(
        () =>
          document.querySelector("[data-cinematic-hero]").dataset
            .activeSlide === "2",
      );
      assert.equal(await hero.getAttribute("data-running"), "false");
      await p.waitForTimeout(6800);
      assert.equal(await hero.getAttribute("data-active-slide"), "2");
    });
    await test("Hero compositions, booking action and responsive image at all five widths", async () => {
      for (const width of [375, 390, 768, 1440, 1920]) {
        await p.setViewportSize({
          width,
          height: width === 768 ? 1024 : width < 700 ? 844 : 1000,
        });
        await p.goto(origin, { waitUntil: "networkidle" });
        const hero = p.locator("[data-cinematic-hero]");
        await hero
          .getByRole("button", { name: "Next hero photograph", exact: true })
          .focus();
        for (let i = 0; i < 3; i++) {
          if (i) await p.keyboard.press("ArrowRight");
          await p.waitForTimeout(1600);
          assert.equal(await hero.getAttribute("data-active-slide"), String(i));
          assert.ok(await p.locator(".header-book").isVisible());
          const currentSrc = await hero
            .locator(".is-current img")
            .evaluate((i) => i.currentSrc);
          assert.equal(
            currentSrc.includes("-mobile.jpg"),
            width < 701 && i === 1,
          );
          await capture(`hero-${i}-${width}`);
        }
      }
    });
    await p.setViewportSize({ width: 1440, height: 1000 });
    await test("Room collection arrows, selection, keyboard and real mouse dragging", async () => {
      await p.goto(origin + "/rooms/", { waitUntil: "networkidle" });
      const root = p.locator(".room-showcase");
      await p
        .getByRole("button", { name: "Next room category", exact: true })
        .click();
      await p.waitForTimeout(600);
      assert.equal(await root.getAttribute("data-selected-room"), "1");
      await p.getByRole("button", { name: /04.*Non-AC/ }).click();
      await p.waitForTimeout(600);
      assert.equal(await root.getAttribute("data-selected-room"), "3");
      await p.locator(".room-showcase__viewport").focus();
      await p.keyboard.press("ArrowLeft");
      await p.waitForTimeout(600);
      assert.equal(await root.getAttribute("data-selected-room"), "2");
      await p.getByRole("button", { name: /01.*Premium/ }).click();
      await p.waitForTimeout(600);
      const box = await p
        .locator(".room-showcase__slide.is-selected .room-showcase__photo")
        .boundingBox();
      await p.mouse.move(box.x + box.width * 0.8, box.y + box.height * 0.5);
      await p.mouse.down();
      await p.mouse.move(box.x + box.width * 0.1, box.y + box.height * 0.5, {
        steps: 20,
      });
      await p.mouse.up();
      await p.waitForTimeout(700);
      assert.notEqual(await root.getAttribute("data-selected-room"), "0");
      assert.equal(await p.locator(".suncity-lightbox").count(), 0);
    });
    await test("Room inline carousel, thumbnails and category-only fullscreen zoom/focus", async () => {
      await p.goto(origin + "/booking/suite-room/", {
        waitUntil: "networkidle",
      });
      await p
        .getByRole("button", { name: "Next room photograph", exact: true })
        .click();
      await p.waitForTimeout(600);
      assert.equal(
        await p.locator(".room-gallery").getAttribute("data-selected-photo"),
        "1",
      );
      await p.locator(".room-gallery__thumbnails button").nth(2).click();
      await p.waitForTimeout(600);
      assert.equal(
        await p.locator(".room-gallery").getAttribute("data-selected-photo"),
        "2",
      );
      const trigger = p.getByRole("button", {
        name: "View all photographs",
        exact: true,
      });
      await trigger.click();
      const dialog = p.getByRole("dialog");
      await dialog.waitFor();
      await p.waitForTimeout(350);
      assert.match(
        await dialog.locator(".yarl__counter").textContent(),
        /3\s*\/\s*6/,
      );
      await dialog
        .getByRole("button", { name: "Zoom in", exact: true })
        .click();
      await p.waitForTimeout(400);
      assert.ok(Number(await dialog.getAttribute("data-zoom")) > 1);
      const sources = await dialog
        .locator(".yarl__slide img")
        .evaluateAll((imgs) => imgs.map((i) => decodeURIComponent(i.src)));
      assert.ok(sources.every((s) => s.includes("executive")));
      await capture("viewer-zoom-1440");
      for (let i = 0; i < 20; i++) {
        await p.keyboard.press("Tab");
        assert.ok(
          await dialog.evaluate((el) => el.contains(document.activeElement)),
        );
      }
      await p.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      assert.ok(await trigger.evaluate((el) => el === document.activeElement));
    });
    await test("Lightbox slideshow is user-controlled and pauses on interaction", async () => {
      await p.locator(".room-gallery__primary").click();
      const dialog = p.getByRole("dialog");
      await dialog.waitFor();
      await p.waitForTimeout(350);
      await dialog
        .getByRole("button", { name: "Play photo slideshow", exact: true })
        .click();
      await p.waitForTimeout(6800);
      assert.match(
        await dialog.locator(".yarl__counter").textContent(),
        /4\s*\/\s*6/,
      );
      await dialog
        .getByRole("button", { name: "Next photograph", exact: true })
        .click();
      assert.ok(
        await dialog
          .getByRole("button", { name: "Play photo slideshow", exact: true })
          .isVisible(),
      );
      await p.keyboard.press("Escape");
    });
    await test("Depth exhibition supports arrows, keyboard and geometry without blank edge margins", async () => {
      await p.goto(origin + "/gallery/", { waitUntil: "networkidle" });
      const rail = p.locator("[data-photo-rail]").first();
      await rail.scrollIntoViewIfNeeded();
      assert.equal(await rail.getAttribute("data-depth"), "true");
      assert.match(
        await rail
          .locator(".photo-rail__plane")
          .first()
          .evaluate((el) => getComputedStyle(el).transform),
        /matrix3d/,
      );
      await rail
        .getByRole("button", {
          name: "Next exhibition photograph",
          exact: true,
        })
        .click();
      await p.waitForTimeout(600);
      assert.equal(await rail.getAttribute("data-selected-photo"), "1");
      await rail.locator(".photo-rail__viewport").focus();
      await p.keyboard.press("ArrowRight");
      await p.waitForTimeout(600);
      assert.equal(await rail.getAttribute("data-selected-photo"), "2");
      await capture("exhibition-depth-1440");
    });
    await test("Occasion discovery switches real venues and exposes every service pathway", async () => {
      await p.goto(origin, { waitUntil: "networkidle" });
      const root = p.locator(".event-discovery");
      await root.getByRole("button", { name: "Meet", exact: true }).click();
      assert.equal(await root.getAttribute("data-selected-occasion"), "1");
      assert.equal(
        await root
          .getByRole("link", { name: "Meeting rooms", exact: true })
          .getAttribute("href"),
        "/our-services/meeting-rooms/",
      );
      await root.getByRole("button", { name: "Parties", exact: true }).click();
      assert.equal(await root.getAttribute("data-selected-occasion"), "2");
      assert.ok(
        await root
          .getByRole("link", { name: "Party hall", exact: true })
          .isVisible(),
      );
      await root.scrollIntoViewIfNeeded();
      await capture("occasion-discovery-1440");
    });
    await test("Photo atlas changes category and opens its complete album", async () => {
      await p.goto(origin + "/gallery/", { waitUntil: "networkidle" });
      const root = p.locator(".property-atlas");
      await root.getByRole("button", { name: /02.*Gather/ }).click();
      assert.equal(await root.getAttribute("data-selected-atlas"), "1");
      await root.locator(".property-atlas__main .photo-button").click();
      await p.getByRole("dialog").waitFor();
      assert.match(
        await p.locator(".yarl__counter").textContent(),
        /1\s*\/\s*10/,
      );
      await p.keyboard.press("Escape");
    });
    await test("Retired hotel film and generated imagery stay off the public pages", async () => {
      for (const [path, $] of documents) {
        assert.equal(
          $("video, img[src*='artwork'], img[src*='originals']").length,
          0,
          path,
        );
      }
    });
    await test("Hotel photo mosaic opens at the chosen view and links to all photographs", async () => {
      await p.goto(origin, { waitUntil: "networkidle" });
      const highlights = p.locator(".hotel-moments");
      const previews = highlights.locator(".photo-button");
      assert.equal(await previews.count(), 5);
      await previews.nth(3).click();
      const dialog = p.getByRole("dialog");
      await dialog.waitFor();
      assert.match(
        await dialog.locator(".yarl__counter").textContent(),
        /4\s*\/\s*10/,
      );
      await p.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      const link = highlights.getByRole("link", { name: "All 67 photographs" });
      await link.click();
      await p.waitForURL("**/gallery/#photographs");
      assert.ok(await p.locator("#photographs .gallery-filters").isVisible());
    });
    await test("Complete 67-photo gallery, filters, batch focus and fullscreen album", async () => {
      await p.goto(origin + "/gallery/", { waitUntil: "networkidle" });
      assert.equal(await p.locator(".photo-gallery figure").count(), 12);
      while (
        await p
          .getByRole("button", {
            name: "Explore more photographs",
            exact: true,
          })
          .count()
      ) {
        const before = await p.locator(".photo-gallery figure").count();
        await p
          .getByRole("button", {
            name: "Explore more photographs",
            exact: true,
          })
          .click();
        assert.ok(
          await p
            .locator(".photo-gallery .photo-button")
            .nth(before)
            .evaluate((el) => el === document.activeElement),
        );
      }
      assert.equal(await p.locator(".photo-gallery figure").count(), 67);
      const livePhotos = await p
        .locator(".photo-gallery figure img")
        .evaluateAll((imgs) =>
          imgs.map(
            (img) =>
              new URL(img.src).searchParams.get("url") ||
              new URL(img.src).pathname,
          ),
        );
      assert.equal(new Set(livePhotos).size, 67);
      for (const src of livePhotos)
        assert.ok(
          registry.some((item) => item.src === src),
          src,
        );
      report.gallery = livePhotos;
      await p.getByRole("button", { name: "Gatherings", exact: true }).click();
      const gatheringImages = await p
        .locator(".photo-gallery figure img")
        .evaluateAll((imgs) =>
          imgs.map((img) => {
            const url = new URL(img.src);
            return url.searchParams.get("url") || url.pathname;
          }),
        );
      assert.deepEqual(
        gatheringImages.sort(),
        venuePhotos.map((photo) => photo.src).sort(),
      );
      await p.getByRole("button", { name: "Guests", exact: true }).click();
      assert.equal(await p.locator(".photo-gallery figure").count(), 8);
      assert.equal(
        await p.locator('.photo-gallery img[src*="guests"]').count(),
        8,
      );
      await p.getByRole("button", { name: "Rooms", exact: true }).click();
      assert.match(
        await p.locator(".gallery-collection-count").textContent(),
        /21 photographs/,
      );
      await p.locator(".photo-gallery .photo-button").first().click();
      await p.getByRole("dialog", { name: "Rooms gallery" }).waitFor();
      assert.match(
        await p.locator(".yarl__counter").textContent(),
        /1\s*\/\s*21/,
      );
      await p.keyboard.press("Escape");
    });
    await test("Reduced-motion gallery has static depth and no automatic slideshow", async () => {
      await p.emulateMedia({ reducedMotion: "reduce" });
      await p.goto(origin, { waitUntil: "networkidle" });
      assert.equal(
        await p.locator("[data-cinematic-hero]").getAttribute("data-running"),
        "false",
      );
      await p.goto(origin + "/gallery/", { waitUntil: "networkidle" });
      const rail = p.locator("[data-photo-rail]");
      assert.equal(await rail.getAttribute("data-depth"), "false");
      assert.equal(
        await rail
          .locator(".photo-rail__plane")
          .first()
          .evaluate((el) => getComputedStyle(el).transform),
        "none",
      );
      await rail.locator(".photo-button").first().click();
      await p.getByRole("dialog").waitFor();
      assert.equal(
        await p
          .getByRole("button", { name: "Play photo slideshow", exact: true })
          .count(),
        0,
      );
      await p.keyboard.press("Escape");
      await p.emulateMedia({ reducedMotion: "no-preference" });
    });
    await test("Short mobile opening keeps booking and controls accessible", async () => {
      await p.setViewportSize({ width: 375, height: 667 });
      await p.goto(origin, { waitUntil: "networkidle" });
      const hero = p.locator("[data-cinematic-hero]");
      assert.ok(await p.locator(".header-book").isVisible());
      await hero
        .getByRole("button", { name: "Next hero photograph", exact: true })
        .click();
      await p.waitForTimeout(1600);
      await capture("short-mobile-375");
    });
    await test("Mobile menu traps focus and Escape restores its trigger", async () => {
      const opener = p.getByRole("button", { name: "Open menu", exact: true });
      await opener.click();
      const dialog = p.getByRole("dialog", { name: "Hotel navigation" });
      await dialog.waitFor();
      for (let i = 0; i < 16; i++) {
        await p.keyboard.press("Tab");
        assert.ok(
          await dialog.evaluate((el) => el.contains(document.activeElement)),
        );
      }
      await p.waitForTimeout(650);
      await capture("mobile-menu-375");
      await p.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      assert.ok(await opener.evaluate((el) => el === document.activeElement));
    });
    await test("Browser back dismisses the viewer and restores native scrolling", async () => {
      await p.goto(origin + "/rooms/", { waitUntil: "networkidle" });
      await p
        .locator(".room-showcase__slide.is-selected")
        .getByRole("link", { name: "Explore this room", exact: true })
        .click();
      await p.waitForURL("**/booking/double-premium-rooms/");
      await p.locator(".room-gallery__primary").click();
      await p.getByRole("dialog").waitFor();
      await p.goBack();
      await p.waitForURL("**/rooms/");
      await p.locator(".suncity-lightbox").waitFor({ state: "hidden" });
      assert.notEqual(
        await p.locator("body").evaluate((el) => getComputedStyle(el).overflow),
        "hidden",
      );
    });
    await test("Booking provider, recovered services and all 20 destinations remain available", async () => {
      await p.goto(origin + "/booking/double-premium-rooms/", {
        waitUntil: "networkidle",
      });
      const href = await p
        .locator(".room-reservation a.button")
        .getAttribute("href");
      if (process.env.NEXT_PUBLIC_BOOKINGGENIE_URL)
        assert.equal(href, process.env.NEXT_PUBLIC_BOOKINGGENIE_URL);
      else
        assert.match(href, /propertyId=542NTxZzw7UwD5UPzfqsH1n1KziMEpuaE0OTg=/);
      for (const path of ["/our-services/", "/near-by-tourists-attractions/"]) {
        const text = documents.get(path)("main").text();
        if (path === "/our-services/")
          for (const term of [
            "Airport transfers",
            "Guest Wi-Fi",
            "Newspapers",
            "Safe-deposit",
          ])
            assert.ok(text.includes(term));
        else
          assert.equal(
            documents.get(path)(".destination-group article").length,
            20,
          );
      }
    });
    const touch = await b.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    const phone = await touch.newPage();
    const cdp = await touch.newCDPSession(phone);
    async function swipe(y) {
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x: 330, y }],
      });
      for (const x of [295, 240, 170, 90, 50])
        await cdp.send("Input.dispatchTouchEvent", {
          type: "touchMove",
          touchPoints: [{ x, y }],
        });
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      });
      await phone.waitForTimeout(700);
    }
    await test("Native touch swipes navigate hero, inline room gallery and fullscreen viewer", async () => {
      await phone.goto(origin, { waitUntil: "networkidle" });
      await swipe(400);
      assert.equal(
        await phone
          .locator("[data-cinematic-hero]")
          .getAttribute("data-active-slide"),
        "1",
      );
      await phone.goto(origin + "/booking/suite-room/", {
        waitUntil: "networkidle",
      });
      const rect = await phone.locator(".room-gallery__slider").boundingBox();
      await swipe(rect.y + rect.height * 0.5);
      assert.equal(
        await phone
          .locator(".room-gallery")
          .getAttribute("data-selected-photo"),
        "1",
      );
      await phone.locator(".room-gallery__primary").click();
      await phone.getByRole("dialog").waitFor();
      await swipe(400);
      assert.match(
        await phone.locator(".yarl__counter").textContent(),
        /3\s*\/\s*6/,
      );
      await phone
        .getByRole("button", { name: "Close photo gallery", exact: true })
        .click();
    });
    await touch.close();
    const wb = await webkit.launch();
    const wp = await wb.newPage({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    await test("WebKit mobile gallery, zoom, menu focus and room carousel", async () => {
      await wp.goto(origin + "/booking/suite-room/", {
        waitUntil: "networkidle",
      });
      await wp
        .getByRole("button", { name: "Next room photograph", exact: true })
        .click();
      await wp.waitForTimeout(700);
      assert.equal(
        await wp.locator(".room-gallery").getAttribute("data-selected-photo"),
        "1",
      );
      await wp.locator(".room-gallery__primary").click();
      const d = wp.getByRole("dialog");
      await d.waitFor();
      await d.getByRole("button", { name: "Zoom in", exact: true }).click();
      await wp.waitForTimeout(400);
      assert.ok(Number(await d.getAttribute("data-zoom")) > 1);
      await wp.screenshot({
        path: `${out}/screenshots/webkit-viewer-390.jpg`,
        type: "jpeg",
      });
      await wp.keyboard.press("Escape");
      await d.waitFor({ state: "hidden" });
      await wp.getByRole("button", { name: "Open menu", exact: true }).click();
      await wp.getByRole("dialog", { name: "Hotel navigation" }).waitFor();
      await wp.keyboard.press("Escape");
      assert.ok(
        await wp
          .getByRole("button", { name: "Open menu", exact: true })
          .evaluate((el) => el === document.activeElement),
      );
    });
    await wb.close();
  }
} finally {
  await b.close();
  report.summary = {
    pages: report.pages.length,
    pageFailures: report.pages.filter((x) => !x.passed).length,
    links: report.links.length,
    linkFailures: report.links.filter((x) => !x.passed).length,
    legacy: report.legacy.length,
    legacyFailures: report.legacy.filter((x) => !x.passed).length,
    photoAssets: report.images.length,
    imageFailures: report.images.filter((x) => !x.passed).length,
    visualCases: report.screenshots.length,
    layoutFailures: report.screenshots.filter(
      (x) => x.overflow || x.broken.length,
    ).length,
    accessibilityViolations: report.accessibility.reduce(
      (n, x) => n + x.violations.length,
      0,
    ),
    interactionChecks: report.interactions.length,
    interactionFailures: report.interactions.filter((x) => !x.passed).length,
    runtimeErrors: report.errors.length,
    screenshotFiles: (await readdir(out + "/screenshots")).filter((n) =>
      n.endsWith(".jpg"),
    ).length,
  };
  await writeFile(
    `${out}/${process.env.QA_REPORT_FILE || "qa-report.json"}`,
    JSON.stringify(report, null, 2) + "\n",
  );
  console.log(report.summary);
  if (
    Object.entries(report.summary).some(
      ([key, value]) =>
        (key.includes("Failures") ||
          key.includes("Violations") ||
          key === "runtimeErrors") &&
        value,
    )
  )
    process.exitCode = 1;
}
