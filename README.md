# Hotel The Suncity — premium Next.js website

Production-ready rebuild of Hotel The Suncity, Patrapada, Bhubaneswar. The site combines an editorial hospitality design system with rooms, celebrations, business events, dining, local discovery and a migration-safe SEO architecture.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

Final local Lighthouse results:

- Mobile: 95 Performance, 100 Accessibility, 100 Best Practices, 100 SEO.
- Desktop: 100 Performance, 100 Accessibility, 100 Best Practices, 100 SEO.
- CLS: 0; TBT: 0 ms.

HTML and JSON reports are stored in `artifacts/`.

## Site coverage

- Premium homepage and responsive navigation.
- Four established room categories on their legacy URLs.
- Marriage mandap, banquet, conference, party hall, meeting rooms and Brothers Dhaba restaurant.
- About, filterable gallery with keyboard lightbox, contact, policies and Bhubaneswar guide.
- Four retained local-intent pages and four new substantive growth pages.
- Five improved articles preserved at their dated WordPress URLs.
- Validated room/event enquiry endpoint with anti-spam checks and visible failure handling.
- Hotel, room, service, restaurant, article, breadcrumb and FAQ structured data.

## Vercel deployment

Import the GitHub repository into Vercel as a Next.js project. No custom build command is required.

Set this environment variable in Vercel before enabling live enquiry delivery:

```text
ENQUIRY_WEBHOOK_URL=https://your-approved-enquiry-endpoint.example
```

Without it, the site deliberately shows a call/WhatsApp fallback instead of reporting a false submission success.

The current SwiftBook property URL remains the source for live rates and availability.

## SEO migration

The `migration/` directory contains the complete 101-URL old-site inventory, recovered business information, contradictory facts and launch report. Current outcomes:

- 30 meaningful legacy URLs preserved with HTTP 200.
- 41 legacy/archive URLs permanently redirected to their closest relevant page.
- 30 unrelated WordPress theme/demo URLs return HTTP 410 with `noindex, follow`.
- Zero accidental 404s in the legacy inventory.

Do not remove `next.config.ts` redirects or `proxy.ts` retirement rules during the domain migration.

## Pre-production checklist

Before pointing `hotelthesuncity.com` at Vercel:

1. Configure and test the enquiry webhook.
2. Confirm the WhatsApp number and facts listed in `migration/questionable-facts.md`.
3. Obtain hotel approval for the policy copy.
4. Add GA4 and verify Google Search Console ownership.
5. Back up the current production site and rerun the 101-URL crawl after cutover.
