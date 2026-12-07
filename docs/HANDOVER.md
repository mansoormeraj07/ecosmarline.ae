# Handover — what is done and what the owner needs to do

## Delivered in GitHub
- Complete website: 19 indexable pages + thank-you + 404, premium responsive design, original content.
- Secure enquiry form → info@ecopergola.ae and info@ecosmartline.com (name, email, phone, service, location,
  message, UAE timestamp, page, IP), with backup copy on the server. Tested end-to-end against a test mail server.
- Floating WhatsApp (wa.me/971553391907) and click-to-call on every page; quote CTAs throughout.
- Technical SEO, schema, sitemap, robots, redirects, security headers, caching (see `docs/SEO.md`).
- Automated build + publish (GitHub Actions) and safe cron deployment with backup, auto-rollback and manual rollback
  (see `docs/DEPLOYMENT.md`).
- Weekly read-only SEO audit and monthly Lighthouse (GitHub Actions; reports kept as artifacts; issue opened on errors).

## Needed from the owner before go-live
1. Access to the cPanel account that hosts **ecosmartline.ae** (it is not in the ecopergola.ae account).
2. Approval to archive the current ecosmartline.ae website (moved to a private folder + full backup, not deleted).
3. SMTP: create a mailbox such as `no-reply@ecosmartline.ae` in that cPanel and enter its password in
   `~/.ecosmartline/config.php` yourself (never send it in chat or commit it).
4. Confirm the WhatsApp/phone number (+971 55 339 1907 in the brief vs +971 55 339 9107 on the sister sites).
5. Confirm products actually offered (motorised retractable fabric pergolas? zip screens?) before adding pages.
6. Real project photos (phone photos are fine) with permission to publish, plus project name/area/system for each.
7. GA4 / Search Console / Bing access or IDs.

## Content rules followed
No invented reviews, awards, certifications, prices, warranty periods or specifications. Illustrations are labelled
as illustrations. ISO certificates of the group are not claimed for Eco Smart Line until confirmed.
