import assert from "node:assert/strict";
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";

// This test owns both local servers. It never contacts the real hotel.
const received = [];
let receiverStatus = 200;
const receiver = createServer(async (req, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  received.push(JSON.parse(body));
  res.writeHead(receiverStatus, { "content-type": "application/json" });
  res.end(JSON.stringify({ ok: receiverStatus === 200 }));
});
await new Promise((resolve) => receiver.listen(0, "127.0.0.1", resolve));
const receiverPort = receiver.address().port;
const port = Number(process.env.QA_ENQUIRY_PORT || 3002);
const origin = `http://127.0.0.1:${port}`;
const server = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "start",
    "--hostname",
    "127.0.0.1",
    "--port",
    String(port),
  ],
  {
    cwd: new URL("../", import.meta.url).pathname,
    env: {
      ...process.env,
      ENQUIRY_WEBHOOK_URL: `http://127.0.0.1:${receiverPort}/enquiry`,
    },
    stdio: "pipe",
  },
);
let logs = "";
server.stdout.on("data", (chunk) => (logs += chunk));
server.stderr.on("data", (chunk) => (logs += chunk));
const results = [];
let browser;
async function test(name, run) {
  try {
    await run();
    results.push({ name, passed: true });
  } catch (error) {
    results.push({ name, passed: false, error: error.message });
  }
}
try {
  for (let n = 0; n < 60; n++) {
    try {
      if ((await fetch(origin)).ok) break;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 200));
    if (n === 59) throw Error(`Local fixture server failed to start: ${logs}`);
  }
  const payload = {
    name: "QA Test",
    phone: "0000000000",
    email: "qa@example.com",
    eventType: "Conference",
    expectedGuests: 15,
    preferredDate: new Date(Date.now() + 86400000 * 3)
      .toISOString()
      .slice(0, 10),
    message: "Local fixture only",
    companyWebsite: "",
    startedAt: Date.now() - 5000,
  };
  const send = (body) =>
    fetch(`${origin}/api/enquiries/`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
  await test("Venue submission forwards the agreed payload and returns success", async () => {
    const r = await send(payload);
    assert.equal(r.status, 200);
    assert.deepEqual(await r.json(), { ok: true });
    assert.equal(received.at(-1).type, "venue-enquiry");
    assert.equal(received.at(-1).expectedGuests, 15);
    assert.equal(received.at(-1).message, "Local fixture only");
  });
  await test("Contact submission is correctly identified", async () => {
    const r = await send({
      ...payload,
      kind: "contact",
      eventType: "General enquiry: Room booking",
    });
    assert.equal(r.status, 200);
    assert.equal(received.at(-1).type, "contact-enquiry");
  });
  await test("A failed delivery returns 502, never a false success", async () => {
    receiverStatus = 500;
    const r = await send(payload);
    assert.equal(r.status, 502);
    assert.match((await r.json()).message, /could not send/);
    receiverStatus = 200;
  });
  await test("Validation failure does not reach the receiver", async () => {
    const before = received.length;
    const r = await send({ ...payload, email: "not-an-email" });
    assert.equal(r.status, 400);
    assert.equal(received.length, before);
  });
  browser = await chromium.launch({
    headless: true,
    channel: process.env.PLAYWRIGHT_CHANNEL || "chrome",
  });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await test("Contact form success message and reset after actual local delivery", async () => {
    await page.goto(origin + "/contact-us/", { waitUntil: "networkidle" });
    await page.locator("input[name=name]").fill("QA Contact");
    await page.locator("input[name=phone]").fill("0000000000");
    await page
      .locator("select[name=subject]")
      .selectOption({ label: "Room booking" });
    await page
      .locator("textarea[name=message]")
      .fill("Local browser fixture only");
    await page.waitForTimeout(1600);
    await page
      .getByRole("button", { name: "Send enquiry", exact: true })
      .click();
    await page.getByRole("status").waitFor();
    assert.match(await page.getByRole("status").textContent(), /Thank you/);
    assert.equal(await page.locator("input[name=name]").inputValue(), "");
    assert.equal(received.at(-1).type, "contact-enquiry");
  });
  await test("Venue form success message and reset after actual local delivery", async () => {
    await page.goto(
      origin + "/our-services/banquet-hall-bhubaneswar/#enquire",
      { waitUntil: "networkidle" },
    );
    await page.locator("input[name=name]").fill("QA Event");
    await page.locator("input[name=phone]").fill("0000000000");
    await page
      .locator("select[name=eventType]")
      .selectOption({ label: "Conference" });
    await page.locator("input[name=expectedGuests]").fill("15");
    await page.locator("input[name=preferredDate]").fill(payload.preferredDate);
    await page.waitForTimeout(1600);
    await page
      .getByRole("button", { name: "Request venue quote", exact: true })
      .click();
    await page.getByRole("status").waitFor();
    assert.match(await page.getByRole("status").textContent(), /Thank you/);
    assert.equal(await page.locator("input[name=name]").inputValue(), "");
    assert.equal(received.at(-1).eventType, "Conference");
  });
} finally {
  if (browser) await browser.close();
  server.kill("SIGTERM");
  await new Promise((resolve) => receiver.close(resolve));
  await mkdir(new URL("../artifacts/redesign/", import.meta.url), {
    recursive: true,
  });
  await writeFile(
    new URL(
      "../artifacts/cinematic/enquiry-fixture-report.json",
      import.meta.url,
    ),
    JSON.stringify(
      {
        testedAt: new Date().toISOString(),
        mode: "LOCAL FIXTURE ONLY — no real hotel delivery",
        tests: results,
        received: received.length,
      },
      null,
      2,
    ) + "\n",
  );
  console.log(results);
  if (results.some((test) => !test.passed)) process.exitCode = 1;
}
