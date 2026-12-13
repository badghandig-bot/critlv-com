# CRIT Networking marketing website

Public domain: **https://critnetworking.com/**. Source repository: **badghandig-bot/critlv-com**.

This is the public marketing website. Quote requests continue to use the existing `https://app.critlv.com/api/leads` service. The employee/client FieldOps application is a separate project.

## Residential requests

Run `npm run build` to render the residential hub and six service pages from scripts/residential.mjs and scripts/render-home.mjs. The pages are fully readable before JavaScript runs. The home form posts multipart data to FieldOps and shows a receipt only after HTTP 201 and a saved ID. It supports up to three optional pictures, re-encoded before upload. FieldOps validates, strips metadata and stores photos privately. Website leads enter the admin Leads queue. Convert a residential lead to a client to prepare a work order and confirm the service address and schedule.

The public, noindex FieldOps link is https://app.critlv.com/residential-quote. Regenerate that self-contained form with `node scripts/share-form.mjs ../fieldops/app/residential-quote/quote.generated.ts` when both repositories are checked out side by side and the form changes.

## SEO and lead reporting update

- Four original service pages for Raleigh and Wake County: structured cabling, security cameras, Wi-Fi/access points, and network racks/closets.
- The Raleigh network services page connects on-site troubleshooting questions with home and business quotes. The service, business, project image, website and breadcrumb metadata match the visible copy.
- Crawlable navigation, unique metadata, extensionless canonical URLs and a fifteen-page sitemap.
- Updated homepage language reflecting owner-scoped, technician-installed and owner-reviewed projects.
- Shared quote handling on the homepage and What We Offer, including service-page prefills, optional customer-reported source, and coarse first-touch source context.
- Optional consented GA4 events for public page views, phone/email intent, quote interactions, and accepted quote requests. Failed or duplicate requests do not become extra leads.
- Working privacy controls. Personal form fields, coupon pages, the network drawing tool, and arbitrary URLs are excluded from optional analytics.

See [docs/ANALYTICS.md](docs/ANALYTICS.md) for the event definitions, campaign links, and account configuration.

## Build and check

Node.js 20 or newer is sufficient. There are no required build dependencies.

```sh
npm run build
npm test
npm run dev
```

`scripts/dev-server.mjs` serves the built static output for local review, with noindex headers. The optional `/__preview__/mobile` route frames the actual site at a 390px viewport for browser QA; it is not in the production output. Build again after source changes before refreshing a running preview.

## Production deployment

Read [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) before publishing. The existing default Wrangler configuration and root `_redirects` belong to the **legacy critlv.com redirect Worker**. The canonical site's separate configuration is `wrangler.critnetworking.jsonc`; it publishes only the generated `dist/` assets and excludes that legacy catch-all.

Account activation is separate from code: a blank GA4 measurement ID intentionally sends no data to Google. Search Console verification is not complete merely because its public verification token is present in HTML.
