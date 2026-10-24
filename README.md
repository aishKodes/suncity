# Hotel The Suncity — The Art of Arriving

A complete local creative redesign for Hotel The Suncity, Patrapada, Bhubaneswar. The architecture remains Next.js App Router, React, TypeScript, Zod and CSS. This iteration has not been pushed or deployed.

## Preview

```bash
npm ci
npm run dev -- --port 3001
```

Open [localhost:3001](http://localhost:3001/).

For the production build used by QA:

```bash
npm run build
npm start -- --port 3001
```

## What changed

- Limestone, espresso and clay design system; Bodoni Moda and DM Sans with retained OFL notices.
- A new asymmetric homepage, editorial property story, immersive room feature, event chapter, dining illustration and city section.
- Four category-specific room presentations, a comparison table, original photo galleries, room essentials and practical booking information.
- Tailored events, dining and gallery pages, plus redesigned story, contact, local, policy and journal layouts.
- A layered CSS solar sculpture with restrained motion, mouse response and static reduced-motion/touch behavior.
- Native dialog galleries and navigation, keyboard/focus behavior, swipe controls, responsive layouts and clear contact actions.
- Recovered Premium and Non-AC photographs from matching hotel pages. Generated campaign media is retained as an archive and is not used on the redesigned pages.
- Transparent SwiftBook handoffs with verified provider category labels. Non-AC availability goes to reservations.
- Validated enquiries with correct contact/venue payload types, success/error states and a prepared-email fallback that retains entered details.
- Patched Next.js 16.4.3 and compatible dependency security updates.

## Validation

```bash
npm run lint
npm run typecheck
npm run build
npm audit
npm run audit:media
npm run qa:redesign
npm run qa:enquiries
```

Run `qa:redesign` while the local production server is running on port 3001, without a real enquiry webhook configured. It checks routes, SEO, legacy outcomes, internal links, screenshots, accessibility and failure states. `QA_BASE_URL` can point it at another local server.

Browser tests default to installed Google Chrome. For bundled Chromium, run `npx playwright install chromium`, then use `PLAYWRIGHT_CHANNEL=chromium`.

`qa:enquiries` owns an isolated Next.js server on port 3002 and a local HTTP receiver. It verifies actual forwarding, errors, browser success messages and form resets. It never sends an enquiry to the hotel. Set `QA_ENQUIRY_PORT` if that port is in use.

Current reports and 17-page screenshot sets at 1440, 1920, 768, 390 and 375px live under `artifacts/redesign/`. The reports directly under `artifacts/` belong to the previous design and are historical. See [the final QA report](docs/redesign/qa-report.md) for measured performance and verification limits.

## Content and design records

- [Creative direction and design system](docs/redesign/creative-direction.md)
- [Content integrity and missing assets](docs/redesign/content-and-assets.md)
- [Structured fact inventory](content/content-audit.ts)
- [Public room and service catalogue](content/site-content.ts)
- [Media inventory](artifacts/redesign/media-audit.json)

Unverified room areas, occupancies, amenities, venue capacities, prices and reviews are not invented. Restaurant photography and current menu/hours need hotel confirmation. WhatsApp links remain hidden until the account is verified.

## SEO continuity

The existing routes, canonical domain, sitemap and redirect/retirement rules remain in place. The 101-URL inventory has intentional outcomes: 30 retained pages, 41 permanent redirects and 30 unrelated demo URLs retired with 410 and noindex. The sitemap contains 34 indexable URLs.

Keep `next.config.ts` redirects and `proxy.ts` retirement rules during any later release. No redesign can guarantee Google rankings; public-domain monitoring is still required after an approved migration.

## Future release configuration

Production deployment requires the owner’s approval under the current brief. For Vercel, the repository remains a standard Next.js project; no custom build command is needed.

Set `ENQUIRY_WEBHOOK_URL` to the hotel-approved HTTP endpoint for real form delivery. Without it, forms explicitly report non-delivery and offer call/email actions. Local fixture tests do not verify real hotel receipt.

The existing SwiftBook property URL is unchanged. Guests choose dates, category and rate plan there. This website does not collect payment-card details, invent provider IDs or silently discard date inputs.

Before release, reconcile the missing hotel facts and media in the content inventory, approve the policy copy, test the actual enquiry receiver, and review the migration report. The production domain and DNS have not been changed.
