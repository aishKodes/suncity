import assert from "node:assert/strict";
import AxeBuilder from "@axe-core/playwright";

export async function cinematicInteractions({
  page,
  context,
  origin,
  out,
  test,
  report,
}) {
  const hero = page.locator("[data-cinematic-hero]");
  const index = () => hero.getAttribute("data-active-slide");
  const home = async () => {
    await page.goto(origin + "/", { waitUntil: "networkidle" });
    await page.waitForFunction(
      () =>
        document.querySelector("[data-cinematic-hero]")?.dataset.running ===
        "true",
    );
  };
  async function capture(name) {
    await page.screenshot({
      path: new URL(`screenshots/${name}.jpg`, out).pathname,
      type: "jpeg",
      quality: 88,
    });
    report.screenshots.push({
      name,
      file: `screenshots/${name}.jpg`,
      width: page.viewportSize().width,
      overflow: false,
      brokenImages: [],
    });
  }
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await test("Hero starts with current and adjacent photo, then advances automatically", async () => {
    await home();
    assert.equal(await hero.locator(".cinema__frame").count(), 2);
    assert.equal(await index(), "0");
    await page.waitForTimeout(6900);
    assert.equal(await index(), "1");
  });
  await test("Hero manual navigation and pause stay paused; explicit play resumes", async () => {
    await hero
      .getByRole("button", { name: "Next hero photograph", exact: true })
      .click();
    await page.waitForTimeout(700);
    await capture("hero-mid-dissolve-1440");
    await page.waitForTimeout(900);
    assert.equal(await index(), "2");
    assert.equal(await hero.getAttribute("data-running"), "false");
    await page.waitForTimeout(6800);
    assert.equal(await index(), "2");
    await hero
      .getByRole("button", { name: "Play hero slideshow", exact: true })
      .click();
    assert.equal(await hero.getAttribute("data-running"), "true");
    await page.waitForTimeout(300);
    await hero
      .getByRole("button", { name: "Pause hero slideshow", exact: true })
      .click();
    await page.waitForTimeout(120);
    const progress = await hero
      .locator("[aria-pressed=true] .cinema-controls__track span")
      .evaluate((el) => getComputedStyle(el).transform);
    await page.waitForTimeout(300);
    assert.equal(
      await hero
        .locator("[aria-pressed=true] .cinema-controls__track span")
        .evaluate((el) => getComputedStyle(el).transform),
      progress,
    );
  });
  await test("Hero focus, leaving viewport and hidden tab persistently stop playback", async () => {
    await home();
    await hero
      .getByRole("button", { name: "Next hero photograph", exact: true })
      .focus();
    assert.equal(await hero.getAttribute("data-running"), "false");
    await home();
    await page.evaluate(() => scrollTo(0, innerHeight * 2));
    await page.waitForTimeout(300);
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(300);
    assert.equal(await hero.getAttribute("data-running"), "false");
    await home();
    await page.evaluate(() => {
      Object.defineProperty(document, "hidden", {
        configurable: true,
        get: () => true,
      });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await page.waitForTimeout(100);
    await page.evaluate(() => {
      delete document.hidden;
      document.dispatchEvent(new Event("visibilitychange"));
    });
    assert.equal(await hero.getAttribute("data-running"), "false");
  });
  await test("Changing the OS motion preference pauses until explicit playback", async () => {
    await home();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForTimeout(120);
    assert.equal(await hero.getAttribute("data-running"), "false");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.waitForTimeout(120);
    assert.equal(await hero.getAttribute("data-running"), "false");
  });
  await test("Hero keyboard navigation and all compositions at five sizes", async () => {
    for (const width of [375, 390, 768, 1440, 1920]) {
      await page.setViewportSize({
        width,
        height: width > 1000 ? 1000 : width === 768 ? 1024 : 844,
      });
      await home();
      await hero
        .getByRole("button", { name: "Next hero photograph", exact: true })
        .focus();
      for (let i = 0; i < 3; i++) {
        if (i) await page.keyboard.press("ArrowRight");
        await page.waitForTimeout(1650);
        assert.equal(await index(), String(i));
        assert.equal(
          await hero
            .getByRole("link", { name: "Reserve a stay", exact: true })
            .isVisible(),
          true,
        );
        await capture(`hero-state-${i}-${width}`);
      }
    }
  });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await test("Room collection arrows, category selection, keyboard and desktop drag", async () => {
    await page.goto(origin + "/rooms/", { waitUntil: "networkidle" });
    const rooms = page.locator(".room-showcase");
    await page
      .getByRole("button", { name: "Next room category", exact: true })
      .click();
    await page.waitForTimeout(700);
    assert.equal(await rooms.getAttribute("data-selected-room"), "1");
    await page
      .getByRole("button", { name: "04 Non-AC Room", exact: true })
      .click();
    await page.waitForTimeout(700);
    assert.equal(await rooms.getAttribute("data-selected-room"), "3");
    await page.locator(".room-showcase__viewport").focus();
    await page.keyboard.press("ArrowLeft");
    await page.waitForTimeout(700);
    assert.equal(await rooms.getAttribute("data-selected-room"), "2");
    await page.getByRole("button", { name: /01\s*Double Executive/ }).click();
    await page.waitForTimeout(700);
    const box = await page
      .locator(".room-showcase__photo")
      .first()
      .boundingBox();
    await page.mouse.move(box.x + box.width * 0.8, box.y + box.height * 0.5);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.2, box.y + box.height * 0.5, {
      steps: 20,
    });
    await page.mouse.up();
    await page.waitForTimeout(900);
    assert.notEqual(await rooms.getAttribute("data-selected-room"), "0");
    assert.equal(await page.locator(".suncity-lightbox").count(), 0);
  });
  await test("Room preview selection and verified category-only lightbox", async () => {
    await page.goto(origin + "/booking/suite-room/", {
      waitUntil: "networkidle",
    });
    await page.locator(".room-gallery__thumbnails button").nth(1).click();
    assert.equal(
      await page.locator(".room-gallery").getAttribute("data-selected-photo"),
      "1",
    );
    await page
      .getByRole("button", { name: "View all photographs", exact: true })
      .click();
    await page.getByRole("dialog").waitFor();
    assert.match(
      await page.locator(".yarl__counter").textContent(),
      /2\s*\/\s*5/,
    );
    const sources = await page
      .locator(".yarl__slide img")
      .evaluateAll((imgs) => imgs.map((img) => decodeURIComponent(img.src)));
    assert.equal(
      sources.every((src) => /executive/.test(src)),
      true,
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
    assert.equal(
      await page
        .locator("body")
        .evaluate((el) => getComputedStyle(el).overflow),
      "hidden",
    );
    await page.keyboard.press("Escape");
    await page.locator(".suncity-lightbox").waitFor({ state: "hidden" });
    assert.equal(
      await page
        .getByRole("button", { name: "View all photographs", exact: true })
        .evaluate((el) => el === document.activeElement),
      true,
    );
  });
  await test("Lightbox zoom, thumbnail selection and optional slideshow", async () => {
    await page.locator(".room-gallery__primary").click();
    const dialog = page.getByRole("dialog");
    await dialog.waitFor();
    await page.waitForTimeout(350);
    await dialog.getByRole("button", { name: "Zoom in", exact: true }).click();
    await page.waitForTimeout(350);
    assert.ok(Number(await dialog.getAttribute("data-zoom")) > 1);
    await capture("lightbox-zoom-1440");
    const axe = await new AxeBuilder({ page })
      .include(".suncity-lightbox")
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    report.accessibility.push({
      path: "/booking/suite-room/ [viewer open]",
      width: 1440,
      violations: axe.violations.map(({ id, impact, description, nodes }) => ({
        id,
        impact,
        description,
        elements: nodes.map((node) => node.target),
      })),
    });
    await dialog.getByRole("button", { name: "Zoom out", exact: true }).click();
    // The thumbnail track virtualizes around the current slide. Select the
    // first visible thumbnail before selecting the last across the loop edge.
    await dialog.getByRole("button", { name: "1 of 5", exact: true }).first().click();
    await dialog
      .getByRole("button", { name: "5 of 5", exact: true })
      .first()
      .click();
    await page.waitForTimeout(500);
    assert.match(
      await dialog.locator(".yarl__counter").textContent(),
      /5\s*\/\s*5/,
    );
    await dialog
      .getByRole("button", { name: "Play photo slideshow", exact: true })
      .click();
    await page.waitForTimeout(6900);
    assert.match(
      await dialog.locator(".yarl__counter").textContent(),
      /1\s*\/\s*5/,
    );
    await page.evaluate(() => {
      Object.defineProperty(document, "hidden", {
        configurable: true,
        get: () => true,
      });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await page.waitForTimeout(100);
    await page.evaluate(() => {
      delete document.hidden;
      document.dispatchEvent(new Event("visibilitychange"));
    });
    assert.equal(
      await dialog
        .getByRole("button", { name: "Play photo slideshow", exact: true })
        .isVisible(),
      true,
    );
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
  });
  await test("Sticky image story, lookbook and venue controls", async () => {
    await page.goto(origin + "/", { waitUntil: "networkidle" });
    for (const i of [0, 1, 2]) {
      await page.locator(`[data-story-step="${i}"]`).scrollIntoViewIfNeeded();
      await page.waitForTimeout(250);
      assert.equal(
        await page.locator(".sticky-story").getAttribute("data-active-story"),
        String(i),
      );
    }
    await page
      .getByRole("button", { name: "Next lookbook photograph", exact: true })
      .click();
    await page.waitForTimeout(700);
    assert.equal(
      await page.locator(".lookbook").getAttribute("data-selected-photo"),
      "1",
    );
    await page.goto(origin + "/our-services/banquet-hall-bhubaneswar/", {
      waitUntil: "networkidle",
    });
    await page
      .getByRole("button", { name: "Next venue photograph", exact: true })
      .click();
    await page.waitForTimeout(1600);
    assert.equal(
      await page.locator(".banquet-showcase").getAttribute("data-active-slide"),
      "1",
    );
  });
  await test("Reduced motion leaves hero manual, static motion and gallery slideshow disabled", async () => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(origin + "/", { waitUntil: "networkidle" });
    assert.equal(await hero.getAttribute("data-running"), "false");
    await page.waitForTimeout(6800);
    assert.equal(await index(), "0");
    await hero
      .getByRole("button", { name: "Next hero photograph", exact: true })
      .click();
    await page.waitForTimeout(200);
    assert.equal(await index(), "1");
    await hero
      .getByRole("button", { name: "A closer look", exact: true })
      .click();
    await page.getByRole("dialog").waitFor();
    assert.equal(
      await page
        .getByRole("button", { name: "Play photo slideshow", exact: true })
        .count(),
      0,
    );
    await capture("reduced-motion-gallery-1440");
    await page.keyboard.press("Escape");
    await page.emulateMedia({ reducedMotion: "no-preference" });
  });
  const touch = await context.browser().newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 1,
  });
  const phone = await touch.newPage();
  phone.on("pageerror", (error) => report.errors.push(error.message));
  const cdp = await touch.newCDPSession(phone);
  async function swipe(x1, x2, y) {
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: x1, y }],
    });
    for (let i = 1; i <= 12; i++) {
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x: x1 + ((x2 - x1) * i) / 12, y }],
      });
    }
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    await phone.waitForTimeout(700);
  }
  await test("Mobile native touch swipes navigate hero, rooms and fullscreen gallery", async () => {
    await phone.goto(origin + "/", { waitUntil: "networkidle" });
    await swipe(330, 55, 420);
    assert.equal(
      await phone
        .locator("[data-cinematic-hero]")
        .getAttribute("data-active-slide"),
      "1",
    );
    await phone.goto(origin + "/rooms/", { waitUntil: "networkidle" });
    await phone
      .locator(".room-showcase__photo")
      .first()
      .scrollIntoViewIfNeeded();
    const b = await phone
      .locator(".room-showcase__photo")
      .first()
      .boundingBox();
    await swipe(330, 55, b.y + b.height / 2);
    assert.notEqual(
      await phone.locator(".room-showcase").getAttribute("data-selected-room"),
      "0",
    );
    await phone.goto(origin + "/booking/suite-room/", {
      waitUntil: "networkidle",
    });
    await phone.locator(".room-gallery__primary").click();
    await phone.getByRole("dialog").waitFor();
    await swipe(330, 55, 400);
    assert.match(
      await phone.locator(".yarl__counter").textContent(),
      /2\s*\/\s*5/,
    );
    const points = (d) => [
      { x: 195 - d, y: 380 },
      { x: 195 + d, y: 420 },
    ];
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: points(30),
    });
    for (const d of [45, 65, 85, 110])
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: points(d),
      });
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    await phone.waitForTimeout(400);
    assert.ok(
      Number(await phone.getByRole("dialog").getAttribute("data-zoom")) > 1,
    );
    await phone.screenshot({
      path: new URL("screenshots/mobile-pinch-zoom-390.jpg", out).pathname,
      type: "jpeg",
      quality: 90,
    });
    report.screenshots.push({
      name: "mobile-pinch-zoom",
      file: "screenshots/mobile-pinch-zoom-390.jpg",
      width: 390,
      overflow: false,
      brokenImages: [],
    });
    await phone
      .getByRole("button", { name: "Close photo gallery", exact: true })
      .click();
    await phone.getByRole("dialog").waitFor({ state: "hidden" });
    await phone.goto(origin + "/gallery/", { waitUntil: "networkidle" });
    await phone.getByRole("button", { name: "Rooms", exact: true }).click();
    await phone
      .getByRole("button", {
        name: /^View Double Executive Room with a double bed/,
      })
      .click();
    await phone.getByRole("dialog").waitFor();
    await phone.waitForTimeout(350);
    await swipe(330, 55, 400);
    assert.match(
      await phone.locator(".yarl__counter").textContent(),
      /2\s*\/\s*15/,
    );
    await phone
      .getByRole("button", { name: "Close photo gallery", exact: true })
      .click();
    await phone.getByRole("dialog").waitFor({ state: "hidden" });
  });
  await cdp.detach();
  await touch.close();
}
