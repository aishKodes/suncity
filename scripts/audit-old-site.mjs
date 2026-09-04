import { mkdir, writeFile } from "node:fs/promises";
import { load } from "cheerio";

const origin = "https://hotelthesuncity.com";
const outputDirectory = new URL("../migration/", import.meta.url);
const sitemapIndexUrl = `${origin}/sitemap_index.xml`;

const normaliseUrl = (value, base = origin) => {
  try {
    const url = new URL(value, base);
    url.hash = "";
    if (url.hostname === "www.hotelthesuncity.com") url.hostname = "hotelthesuncity.com";
    return url.toString();
  } catch {
    return null;
  }
};

const unique = (values) => [...new Set(values.filter(Boolean))];
const compactText = (value) => value.replace(/\s+/g, " ").trim();
const csvCell = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
const csv = (rows, columns) => [
  columns.map(csvCell).join(","),
  ...rows.map((row) => columns.map((column) => csvCell(row[column])).join(",")),
].join("\n");

function pageType(url) {
  const path = new URL(url).pathname;
  if (path === "/") return "home";
  if (path.startsWith("/booking/")) return "room";
  if (path.startsWith("/our-services/")) return "service";
  if (/^\/\d{4}\//.test(path)) return "article";
  if (path.startsWith("/category/") || path.startsWith("/tag/") || path.startsWith("/author/")) return "archive";
  if (path.startsWith("/gva_template/") || path.startsWith("/case/") || path.startsWith("/event/")) return "template-garbage";
  if (path.startsWith("/ts_amenities/")) return "amenity-archive";
  return "page";
}

function recommendation(url, type, status) {
  const path = new URL(url).pathname;
  if (status >= 400) return "REMOVE";
  if (path === "/" || path === "/about-us/" || path === "/contact-us/" || path === "/gallery/") return "KEEP + IMPROVE";
  if (type === "room" || type === "service" || type === "article") return "KEEP + IMPROVE";
  if (path === "/rooms/" || path === "/our-services/" || path === "/near-by-tourists-attractions/") return "KEEP + IMPROVE";
  if (path.includes("hotel-near-")) return "VERIFY FACTS";
  if (type === "template-garbage" || path.startsWith("/gva_template/") || path.startsWith("/case/")) return "REMOVE";
  if (type === "archive" || type === "amenity-archive") return "MERGE";
  if (/\/(ba-|confirmation|my-account|all-items|rooms-list-view|rooms-sidebar-filter|portfolio-01|team|testimonials)/.test(path)) return "301 REDIRECT";
  if (path === "/privacy-policys/") return "301 REDIRECT";
  return "VERIFY FACTS";
}

async function fetchText(url) {
  const response = await fetch(url, {
    redirect: "follow",
    headers: { "user-agent": "HotelTheSuncityMigrationAudit/1.0 (+staging rebuild)" },
    signal: AbortSignal.timeout(45_000),
  });
  return { response, text: await response.text() };
}

async function getSitemapUrls() {
  const { text } = await fetchText(sitemapIndexUrl);
  const sitemapUrls = [...text.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1].replaceAll("&amp;", "&"));
  const childXml = await Promise.all(sitemapUrls.map(async (url) => (await fetchText(url)).text));
  return unique(childXml.flatMap((xml) => [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => normaliseUrl(match[1].replaceAll("&amp;", "&")))));
}

function extractPage(url, status, finalUrl, html, headers) {
  const $ = load(html);
  $("script:not([type='application/ld+json']), style, noscript, svg, form").remove();
  const allLinks = unique($("a[href]").map((_, el) => normaliseUrl($(el).attr("href"), finalUrl)).get());
  const images = unique($("img").map((_, el) => {
    const src = $(el).attr("data-src") || $(el).attr("data-lazy-src") || $(el).attr("src");
    const imageUrl = normaliseUrl(src, finalUrl);
    if (!imageUrl) return null;
    return JSON.stringify({ url: imageUrl, alt: compactText($(el).attr("alt") || "") });
  }).get()).map((entry) => JSON.parse(entry));
  const mainText = compactText($("main, #wp-main-content, article").first().text() || $("body").text());
  const rawText = compactText($("body").text());
  const emails = unique(rawText.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) || []);
  const phones = unique(rawText.match(/(?:\+?91[\s()-]*)?[6-9]\d{4}[\s-]?\d{5}/g) || []).map((item) => compactText(item));
  const bookingUrls = allLinks.filter((link) => /swiftbook|booking|checkout/i.test(link));
  const schemas = $("script[type='application/ld+json']").map((_, el) => compactText($(el).text())).get();
  const robots = $("meta[name='robots']").attr("content") || headers.get("x-robots-tag") || "";
  const type = pageType(url);
  return {
    url,
    status,
    finalUrl,
    pageType: type,
    title: compactText($("title").first().text()),
    metaDescription: $("meta[name='description']").attr("content") || "",
    canonical: normaliseUrl($("link[rel='canonical']").attr("href"), finalUrl) || "",
    h1: $("h1").map((_, el) => compactText($(el).text())).get(),
    h2: $("h2").map((_, el) => compactText($(el).text())).get(),
    h3: $("h3").map((_, el) => compactText($(el).text())).get(),
    mainBodyText: mainText,
    images,
    internalLinks: allLinks.filter((link) => new URL(link).hostname.endsWith("hotelthesuncity.com")),
    externalLinks: allLinks.filter((link) => !new URL(link).hostname.endsWith("hotelthesuncity.com")),
    phoneNumbers: phones,
    emails,
    bookingUrls,
    schema: schemas,
    robots,
    wordCount: mainText ? mainText.split(/\s+/).length : 0,
    migrationRecommendation: recommendation(url, type, status),
  };
}

async function mapLimit(items, limit, task) {
  const output = new Array(items.length);
  let index = 0;
  await Promise.all(Array.from({ length: limit }, async () => {
    while (index < items.length) {
      const current = index++;
      output[current] = await task(items[current], current);
    }
  }));
  return output;
}

async function main() {
  await mkdir(outputDirectory, { recursive: true });
  const urls = await getSitemapUrls();
  const pages = await mapLimit(urls, 4, async (url) => {
    try {
      const { response, text } = await fetchText(url);
      return extractPage(url, response.status, response.url, text, response.headers);
    } catch (error) {
      return { url, status: 0, finalUrl: "", pageType: pageType(url), title: "", metaDescription: "", canonical: "", h1: [], h2: [], h3: [], mainBodyText: "", images: [], internalLinks: [], externalLinks: [], phoneNumbers: [], emails: [], bookingUrls: [], schema: [], robots: "", wordCount: 0, migrationRecommendation: "VERIFY FACTS", error: String(error) };
    }
  });

  const flatPages = pages.map((page) => ({
    URL: page.url,
    "HTTP status": page.status,
    "page type": page.pageType,
    title: page.title,
    "meta description": page.metaDescription,
    canonical: page.canonical,
    H1: page.h1.join(" | "),
    H2: page.h2.join(" | "),
    H3: page.h3.join(" | "),
    "main body text": page.mainBodyText,
    images: page.images.map((image) => image.url).join(" | "),
    "image alt text": page.images.map((image) => image.alt).filter(Boolean).join(" | "),
    "internal links": page.internalLinks.join(" | "),
    "external links": page.externalLinks.join(" | "),
    "phone numbers": page.phoneNumbers.join(" | "),
    emails: page.emails.join(" | "),
    "booking URLs": page.bookingUrls.join(" | "),
    schema: page.schema.join(" | "),
    "robots/noindex": page.robots,
    "word count": page.wordCount,
    "migration recommendation": page.migrationRecommendation,
  }));
  const inventoryColumns = Object.keys(flatPages[0]);

  const targetFor = (page) => {
    const path = new URL(page.url).pathname;
    if (page.migrationRecommendation.startsWith("KEEP")) return path;
    if (path === "/privacy-policys/") return "/privacy-policy/";
    if (/rooms-(list-view|sidebar-filter)/.test(path)) return "/rooms/";
    if (page.pageType === "archive") return "/news/";
    if (page.pageType === "amenity-archive") return "/about-us/";
    if (page.pageType === "template-garbage") return "REMOVE / 410";
    return "TO DECIDE";
  };
  const mapRows = pages.map((page) => ({
    "OLD URL": page.url,
    "NEW URL": targetFor(page),
    ACTION: page.migrationRecommendation,
    STATUS: page.status,
    REDIRECT: page.migrationRecommendation === "301 REDIRECT" ? targetFor(page) : "",
    TITLE: page.title,
    H1: page.h1.join(" | "),
    CANONICAL: page.canonical,
    "SEO NOTES": page.robots || "",
    "MIGRATION RISK": page.migrationRecommendation === "KEEP + IMPROVE" ? "medium" : page.migrationRecommendation === "REMOVE" ? "high" : "review",
  }));

  await Promise.all([
    writeFile(new URL("old-site-inventory.csv", outputDirectory), csv(flatPages, inventoryColumns)),
    writeFile(new URL("old-site-content.json", outputDirectory), JSON.stringify({ crawledAt: new Date().toISOString(), origin, sitemapIndexUrl, pageCount: pages.length, pages }, null, 2)),
    writeFile(new URL("url-map.csv", outputDirectory), csv(mapRows, ["OLD URL", "NEW URL", "ACTION", "STATUS", "REDIRECT", "TITLE", "H1", "CANONICAL", "SEO NOTES", "MIGRATION RISK"])),
    writeFile(new URL("recovered-business-info.md", outputDirectory), `# Recovered business information\n\nAudit date: ${new Date().toISOString()}\n\n## High-confidence facts\n\n- Business name: Hotel The Suncity (also rendered as The Sun City Hotel on legacy pages).\n- Phone: +91 99378 29504.\n- Address used by the contact page: Besides HDFC Bank, NH-5, In front of Sani Mandir, Patrapada, Bhubaneswar, Odisha 751019. The footer instead says NH-16; road designation needs confirmation.\n- Emails: reservationhotelsuncity@gmail.com and ggmsuncity@gmail.com.\n- Existing booking provider: SwiftBook.\n- Existing room URLs: /booking/suite-room/, /booking/double-premium-rooms/, /booking/double-superior-rooms/, /booking/non-ac-rooms/.\n- Existing event facilities named on the site: banquet hall, marriage mandap, conference hall, meeting rooms and party hall.\n- Current social links found: Facebook, X/Twitter and YouTube.\n\n## Booking URL\n\n- https://www.swiftbook.io/inst/#home?propertyId=542NTxZzw7UwD5UPzfqsH1n1KziMEpuaE0OTg=&JDRN=Y\n\n## Notes\n\nThe same phone number is exposed as the live WhatsApp action candidate, but the crawl did not find a durable wa.me URL. Treat WhatsApp ownership as likely, not independently verified.\n`),
    writeFile(new URL("questionable-facts.md", outputDirectory), `# Questionable and contradictory facts\n\nThese statements were recovered but are deliberately omitted from production until confirmed.\n\n- **Road name:** contact page says NH-5; footer and embedded map say NH-16.\n- **Room sizes:** cards label 165–230 values as square metres, while room body copy calls some of the same values square feet. Premium and Superior values appear swapped.\n- **Occupancy:** Executive and Superior say three guests; Premium says two. Confirm all occupancies.\n- **Check-in:** legacy room pages say 9:00 AM to anytime; confirm.\n- **Check-out:** legacy room pages say before noon; confirm.\n- **Room names:** /booking/suite-room/ is titled Double Executive Rooms. Confirm preferred guest-facing names and whether these are rooms or suites.\n- **Amenities:** free laundry, 24/7 housekeeping, valet parking, airport transfers, spa, pool, bar, board rooms and a 24-hour coffee shop appear in legacy/template content. Confirm each individually.\n- **Bathroom features:** tub, shower cubicle and bathrobes appear in Premium copy but are not supported by the recovered bathroom photo.\n- **Views:** room pages claim city or infinity-pool views; an infinity pool is not supported by reliable property material.\n- **Travel times:** 10 minutes to airport and 2 minutes to bus stand are unverified marketing claims.\n- **Visitor volume/discount:** 1,000+ monthly guests and a 30% discount are unverified.\n- **Reviews:** legacy testimonials are unattributed beyond names and are not labelled as platform-verified. They are not reused.\n- **Template contamination:** room pages include Everest Base Camp trekking instructions and generic hotel-suite prose. Event and portfolio pages include unrelated adventure/property-demo content.\n- **Social profiles:** contact page includes Envato template profiles and labels Pinterest as LinkedIn. Those links are discarded.\n`),
    writeFile(new URL("pre-launch-report.md", outputDirectory), `# Pre-launch migration report\n\nGenerated from the live Yoast sitemap and page crawl. This is an interim Phase A report; new staging coverage remains limited to the approved visual-system pages.\n\n| Old URL | New URL | Action | Live status | Redirect | Title | H1 | Canonical | SEO notes | Migration risk |\n|---|---|---|---:|---|---|---|---|---|---|\n${mapRows.map((row) => `| ${row["OLD URL"]} | ${row["NEW URL"]} | ${row.ACTION} | ${row.STATUS} | ${row.REDIRECT || "—"} | ${String(row.TITLE).replaceAll("|", "\\|")} | ${String(row.H1).replaceAll("|", "\\|")} | ${row.CANONICAL || "—"} | ${row["SEO NOTES"] || "—"} | ${row["MIGRATION RISK"]} |`).join("\n")}\n\n## Open migration issues\n\n- Complete design-approved templates before implementing every preserved route.\n- Confirm all facts in questionable-facts.md.\n- Connect enquiry forms to an approved delivery provider and add anti-spam credentials.\n- Verify SwiftBook parameter support before passing dates or guest counts.\n- Add verified distances and travel times only after map confirmation.\n- Replace or supplement recovered WordPress photography when the new supplied photo collection is available.\n- Run a staging-to-live parity crawl, Lighthouse and form-delivery tests before production cutover.\n`),
  ]);
  console.log(`Audited ${pages.length} sitemap URLs into migration/.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
