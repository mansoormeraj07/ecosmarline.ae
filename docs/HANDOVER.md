# Handover — what is done and what the owner needs to do

## Delivered in GitHub
- Complete website: 19 indexable pages + thank-you + 404, premium responsive design, original content.
- Secure enquiry form → info@ecopergola.ae and info@ecosmartline.com (name, email, phone, service, location,
  message, UAE timestamp, page, IP), with backup copy on the server. Tested end-to-end against a test mail server.
- Floating WhatsApp (wa.me/971553399107, confirmed 8 Dec 2026) and click-to-call on every page; quote CTAs throughout.
- Technical SEO, schema, sitemap, robots, redirects, security headers, caching (see `docs/SEO.md`).
- Automated build + publish (GitHub Actions) and safe cron deployment with backup, auto-rollback and manual rollback
  (see `docs/DEPLOYMENT.md`).
- Weekly read-only SEO audit and monthly Lighthouse (GitHub Actions; reports kept as artifacts; issue opened on errors).

## Live status (8 Dec 2026)
- Live at https://ecosmartline.ae since 7 Dec 2026 17:27 UTC (cPanel account `ecosmartlineae`, web root `public_html`).
- Old site archived (not deleted) to `~/.ecosmartline/legacy-20261207-172704/` with a full `.tar.gz`.
- Cron: every 15 min, deploys new `production` commits; after each deploy, IndexNow notifies Bing and other
  IndexNow engines of the sitemap URLs (key file `/a5613ef5603a44a982499cebc8120cf8.txt`, public by design; same key as the OpenSEO project).
- Verified live: pages 200, old `.php` URLs 301, old scripts 404, internal files 403, HSTS/CSP/nosniff headers, Brotli.
- Form: test enquiry accepted on the live server and sent via the server's mail(); inbox delivery to be confirmed.

## Still needed from the owner
1. SMTP: create a mailbox such as `no-reply@ecosmartline.ae` in that cPanel and enter its password in
   `~/.ecosmartline/config.php` yourself (never send it in chat or commit it).
2. (Done) Phone/WhatsApp confirmed by owner: +971 55 339 9107.
3. Confirm products actually offered (motorised retractable fabric pergolas? zip screens?) before adding pages.
4. Real project photos (phone photos are fine) with permission to publish, plus project name/area/system for each.
5. GA4 / Search Console / Bing access or IDs.

## Content rules followed
No invented reviews, awards, certifications, prices, warranty periods or specifications. Illustrations are labelled
as illustrations. ISO certificates of the group are not claimed for Eco Smart Line until confirmed.
