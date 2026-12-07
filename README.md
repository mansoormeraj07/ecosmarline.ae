# ecosmartline.ae — Eco Smart Line website

Premium, SEO-focused website for **Eco Smart Line**, the outdoor-living brand (pergolas, glass rooms,
sliding glass walls) of the Eco Pergola group in Dubai.

**GitHub is the source of truth.** Never edit files on the server: change them here, merge to `main`,
and the site deploys itself.

## How it works

```
main (source) ──GitHub Actions──▶ build + SEO checks + form tests ──▶ production branch (built site)
                                                                              │
cPanel cron (every 15 min) ── deploy.sh: fetch → validate → backup → sync → health check ─┘
                                                     (auto-rollback on failure)
```

| Path | What it is |
| --- | --- |
| `src/site.config.mjs` | Business facts: phone, WhatsApp, emails, address, hours, tracking IDs. Change once, used everywhere. |
| `src/pages/*.mjs` | Page content (home, pergolas, glass, guides, company pages). |
| `src/lib/` | Layout (header, mega menu, footer, forms), templates, JSON-LD schema, illustrations. |
| `src/assets/` | CSS design system and the small progressive-enhancement script. |
| `src/images/images.json` | Photo manifest. Photos are converted to AVIF/WebP in several sizes at build time. |
| `php/api/quote.php` | Enquiry endpoint: CSRF, honeypot, time-trap, rate limit, validation, SMTP delivery, backup copy. |
| `public/.htaccess` | HTTPS/host redirects, 301s from old URLs, security headers, compression, caching. |
| `deploy/` | `deploy.sh` (deploy, backup, rollback), config examples, cron line. |
| `scripts/` | `build.mjs`, `fetch-images.mjs`, `seo-audit.mjs` (read-only live audit). |
| `.github/workflows/` | Build & publish; weekly SEO maintenance + monthly Lighthouse. |
| `docs/` | Deployment, SEO, Search Console/Bing, handover. |

## Local development

```bash
npm ci
npm run build        # outputs dist/, fails on SEO problems (titles, descriptions, H1, alt, links, JSON-LD)
npm run test:form    # end-to-end test of the enquiry form against a fake SMTP server
npm run preview      # php -S 127.0.0.1:8080 -t dist
```

Requirements: Node 20+, PHP 7.4+ (for the form endpoint and tests), Python 3 (fake SMTP in tests).

## Secrets

No password, token or SMTP credential is ever committed. The form reads
`/home/<cpanel-user>/.ecosmartline/config.php` (outside the web root) — see `deploy/config.example.php`.
The repository is public, so treat everything in it as public.

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) and [docs/HANDOVER.md](docs/HANDOVER.md).
