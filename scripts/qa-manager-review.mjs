import { chromium, webkit } from "@playwright/test";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";

const origin = process.env.QA_BASE_URL || "http://localhost:3001";
const out = "artifacts/manager-review";
await mkdir(out + "/screenshots", { recursive: true });
const results = [];
const rooms = [
  "Premium AC Room",
  "Executive AC Room",
  "Superior AC Room",
  "Standard Non-AC Room",
];
const daysFromNow = (n) =>
  new Date(Date.now() + 86400000 * n).toISOString().slice(0, 10);
const bookingUrl =
  process.env.NEXT_PUBLIC_BOOKINGGENIE_URL ||
  "https://www.swiftbook.io/inst/#home?propertyId=542NTxZzw7UwD5UPzfqsH1n1KziMEpuaE0OTg=&JDRN=Y";
for (const [engine, width] of [
  [chromium, 1440],
  [chromium, 768],
  [webkit, 390],
]) {
  const browser = await engine.launch(
    engine === chromium ? { channel: "chrome" } : {},
  );
  try {
    const page = await browser.newPage({
      viewport: { width, height: width < 500 ? 844 : 950 },
      hasTouch: width < 900,
      isMobile: width < 900,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.setDefaultTimeout(7000);
    async function test(name, fn) {
      try {
        await fn();
        results.push({ width, name, passed: true });
        console.log("PASS", width, name);
      } catch (e) {
        results.push({ width, name, passed: false, error: e.message });
        console.log("FAIL", width, name, e.message.slice(0, 260));
      }
    }
    const goto = (path) =>
      page.goto(origin + path, { waitUntil: "networkidle" });
    async function capture(name) {
      await page.screenshot({
        path: out + "/screenshots/" + name + "-" + width + ".jpg",
        quality: 85,
        type: "jpeg",
      });
    }
    await test("Four categories, future dates, tariff and secure provider handoff", async () => {
      await goto("/");
      assert.equal(
        await page.locator(".header-book").getAttribute("href"),
        bookingUrl,
      );
      const form = page.locator(".stay-request");
      assert.deepEqual(
        (await form.locator("[name=category] option").allTextContents()).slice(
          1,
        ),
        rooms,
      );
      await form.locator("[name=category]").selectOption({ label: rooms[3] });
      await form.locator("[name=guests]").selectOption("3");
      const arrival = form.getByLabel("Check-in"),
        departure = form.getByLabel("Check-out");
      await arrival.fill(daysFromNow(-2));
      assert.ok(await arrival.evaluate((el) => el.validity.rangeUnderflow));
      await arrival.fill(daysFromNow(30));
      await departure.fill(daysFromNow(30));
      assert.ok(await departure.evaluate((el) => el.validity.rangeUnderflow));
      await departure.fill(daysFromNow(31));
      await arrival.fill(daysFromNow(32));
      assert.equal(await departure.inputValue(), "");
      await departure.fill(daysFromNow(34));
      await form.locator("button").click();
      const dialog = page.getByRole("dialog", { name: "Request a tariff" });
      await dialog.waitFor();
      for (const link of await dialog.locator("a").all()) {
        const url = new URL(await link.getAttribute("href"));
        const message =
          url.searchParams.get("body") || url.searchParams.get("text");
        assert.ok(
          message.includes(rooms[3]) &&
            message.includes("Guests: 3") &&
            !message.includes("Select date"),
        );
      }
      await capture("rates");
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
    });
    await test("Stay comparison and four distinct room galleries", async () => {
      await goto("/rooms/");
      const table = page.locator(".room-comparison tbody tr th a");
      assert.deepEqual(await table.allTextContents(), rooms);
      assert.ok(
        await page
          .locator(".comparison-scroll")
          .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
      );
      const paths = await table.evaluateAll((els) =>
        els.map((el) => el.pathname),
      );
      const seen = new Set();
      for (const [i, path] of paths.entries()) {
        await goto(path);
        assert.equal(await page.locator("h1").textContent(), rooms[i]);
        const sources = await page
          .locator(".room-gallery__track img")
          .evaluateAll((els) =>
            els.map(
              (el) =>
                new URL(el.src).searchParams.get("url") ||
                new URL(el.src).pathname,
            ),
          );
        assert.equal(sources.length, [2, 6, 1, 1][i]);
        for (const image of sources) {
          assert.ok(!seen.has(image), image);
          seen.add(image);
        }
        assert.ok(await page.locator(".rate-enquiry").isVisible());
      }
    });
    await test("All eleven tour pages, stops, enquiry links and trip details", async () => {
      await goto("/sightseeing-tours/");
      const links = await page
        .locator(".journey-card .journey-actions")
        .evaluateAll((rows) =>
          rows.map((row) =>
            Array.from(row.querySelectorAll("a"), (link) =>
              link.getAttribute("href"),
            ),
          ),
        );
      assert.equal(new Set(links.map((pair) => pair[0])).size, 11);
      for (const [i, [path, enquire]] of links.entries()) {
        assert.equal(enquire, path + "#enquire");
        await goto(enquire);
        const route = page.locator(".route-page");
        const stops = await route.locator("ol").innerText();
        for (const place of [
          [
            "Lingaraj",
            "Khandagiri",
            "Dhauli",
            "Parashurameswar",
            "Rajarani",
            "Mukteswar",
          ],
          ["Jagannath", "Puri Beach", "Gundicha"],
          ["Konark Sun Temple", "Chandrabhaga", "Ramachandi"],
          ["Nandankanan", "Botanical Garden"],
          ["Satapada", "Chilika Lake", "regulations"],
          ["Bhubaneswar", "Puri", "Konark"],
          ["Dhauli", "Puri"],
          ["Satapada", "Puri"],
          ["Rajarani", "Konark"],
          ["Nandankanan", "Puri"],
          ["Chilika Lake"],
        ][i])
          assert.ok(stops.includes(place), path + " " + place);
        assert.equal(await route.locator(".route-overview dd").count(), 3);
        assert.equal(
          await route
            .locator('.tour-request a[href^="https://wa.me/919937829504?"]')
            .count(),
          1,
        );
        assert.equal(
          await route
            .locator(
              '.tour-request a[href^="mailto:reservationhotelsuncity@gmail.com?"]',
            )
            .count(),
          1,
        );
        assert.equal(
          await route
            .locator('.tour-request a[href="tel:+919937829504"]')
            .count(),
          1,
        );
        await route.getByLabel("Travellers").selectOption("4");
        await route.locator("textarea").fill("Hotel pickup & return");
        await route.locator('input[type="date"]').fill(daysFromNow(21));
        await route.getByLabel("Include a room quote").check();
        const duration = route.getByLabel("Duration");
        if (path.endsWith("/custom/"))
          await duration.selectOption({ label: "Custom duration" });
        for (const link of await route
          .locator('.tour-request a:not([href^="tel:"])')
          .all()) {
          const url = new URL(await link.getAttribute("href"));
          const message =
            url.searchParams.get("text") || url.searchParams.get("body");
          for (const expected of [
            await route.locator("h1").innerText(),
            "Travellers: 4",
            daysFromNow(21),
            await duration.inputValue(),
            "Hotel pickup & return",
            "Please also quote for rooms",
          ])
            assert.ok(message.includes(expected), expected);
        }
        assert.ok(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
        );
        if (i === 0) {
          await route
            .locator(".tour-request")
            .evaluate((el) =>
              el.scrollIntoView({ block: "center", behavior: "instant" }),
            );
          await capture("tour-request");
        }
      }
    });
    await test("Guest album opens from home and keeps photos separate from quotes", async () => {
      await goto("/");
      const album = page.locator("#guest-photos");
      assert.equal(await album.locator(".photo-button").count(), 3);
      await album.getByRole("link", { name: "All 8 guest photos" }).click();
      await page.waitForURL("**/guest-reviews/#guest-photos");
      const portraits = album.locator(".photo-button");
      assert.equal(await portraits.count(), 8);
      assert.equal(
        await page
          .locator("#reviews img[src*='guests'], #guest-photos blockquote")
          .count(),
        0,
      );
      await portraits.nth(2).click();
      const viewer = page.getByRole("dialog", { name: "The guest album" });
      await viewer.waitFor();
      const counter = viewer.locator(".yarl__counter");
      assert.match(await counter.textContent(), /3\s*\/\s*8/);
      await page.keyboard.press("ArrowRight");
      await counter.filter({ hasText: /4\s*\/\s*8/ }).waitFor();
      await page.keyboard.press("Escape");
      await viewer.waitFor({ state: "hidden" });
      assert.ok(
        await portraits.nth(2).evaluate((el) => el === document.activeElement),
      );
    });
    await test("Banquet page shows five views and opens all ten new photographs", async () => {
      await goto("/our-services/banquet-hall-bhubaneswar/");
      const photos = page.locator(".photo-gallery .photo-button");
      assert.equal(await photos.count(), 5);
      await photos.last().click();
      const dialog = page.getByRole("dialog", { name: "Banquet Hall gallery" });
      await dialog.waitFor();
      const counter = dialog.locator(".yarl__counter");
      assert.match(await counter.textContent(), /5\s*\/\s*10/);
      await page.keyboard.press("ArrowRight");
      await counter.filter({ hasText: /6\s*\/\s*10/ }).waitFor();
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
    });
    await test("Guest review sources, feedback and manager contact", async () => {
      await goto("/guest-reviews/");
      assert.equal(
        await page
          .locator(
            '.review-sources a[href*="writereview?placeid=ChIJ_____8unGToRbcDplPsJIAM"] img',
          )
          .count(),
        1,
      );
      assert.equal(
        await page
          .locator(
            '.review-sources a[href*="tripadvisor.in/Hotel_Review-g297661-d12952894-"] img',
          )
          .count(),
        1,
      );
      // Test actual logo clicks without requiring a signed-in Google account.
      for (const link of await page.locator(".review-sources a").all()) {
        const href = await link.getAttribute("href");
        const intercept = (route) =>
          route.fulfill({ contentType: "text/html", body: "<p>Review</p>" });
        await page.context().route(href, intercept);
        try {
          const [popup] = await Promise.all([
            page.waitForEvent("popup"),
            link.locator("img").click(),
          ]);
          await popup.waitForURL(href);
          await popup.close();
        } finally {
          await page.context().unroute(href, intercept);
        }
      }
      assert.match(
        await page
          .locator('.feedback-invite a[href^="mailto:ggmsuncity"]')
          .innerText(),
        /Group General Manager/i,
      );
      assert.equal(
        await page
          .locator('blockquote[cite^="https://www.makemytrip.com"]')
          .count(),
        3,
      );
      assert.equal(
        await page
          .locator('.feedback-invite a[href^="mailto:ggmsuncity"]')
          .count(),
        1,
      );
      assert.equal(
        await page
          .locator('.feedback-invite a[href="tel:+919937829504"]')
          .count(),
        1,
      );
    });
    await test("Contact and venue drafts preserve entered values without sending", async () => {
      await page.route("**/api/enquiries/", (route) =>
        route.request().method() === "GET"
          ? route.fulfill({ json: { online: false } })
          : route.abort(),
      );
      for (const venue of [false, true]) {
        await goto(
          venue ? "/our-services/banquet-hall-bhubaneswar/" : "/contact-us/",
        );
        const form = page.locator(venue ? ".quote-form" : ".inquiry-form");
        await form.locator("[name=name]").fill("Preview Guest");
        await form.locator("[name=phone]").fill("0000000000");
        await form.locator("[name=message]").fill("Preview request & details");
        if (venue) {
          await form.locator("[name=eventType]").selectOption("Reception");
          await form.locator("[name=expectedGuests]").fill("48");
          await form.locator("[name=preferredDate]").fill(daysFromNow(30));
        } else
          await form.locator("[name=subject]").selectOption("Guest feedback");
        await form.locator("button").click();
        await form.locator(".draft-options").waitFor();
        const email = new URL(
          await form.locator(".draft-options a").first().getAttribute("href"),
        );
        assert.ok(
          email.searchParams.get("body").includes("Preview request & details"),
        );
        if (venue) {
          const message = new URL(
            await form.locator(".draft-options a").last().getAttribute("href"),
          ).searchParams.get("text");
          assert.ok(
            message.includes("Guests: 48") && message.includes(daysFromNow(30)),
          );
        } else assert.equal(email.pathname, "ggmsuncity@gmail.com");
        await form.locator("[name=message]").fill("Updated details");
        assert.equal(await form.locator(".draft-options").count(), 0);
      }
    });
    await test("No uncaught client errors", () => assert.deepEqual(errors, []));
  } finally {
    await browser.close();
  }
}
await writeFile(
  out + "/manager-checks.json",
  JSON.stringify(results, null, 2) + "\n",
);
if (results.some((r) => !r.passed)) process.exitCode = 1;
