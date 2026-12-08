# SEO: strategy, technical audit and search engine setup

## Positioning
ecosmartline.ae is the group's **outdoor-living** site (pergolas, glass rooms, sliding glass walls). It avoids
competing head-on with ecopergola.ae (general aluminium & glass contracting) and ecosmartline.com (facades & doors).
Full research: Phase 1/2 document shared in the project thread.

## Keyword-to-page map
| Page | Primary keyword | Supporting |
| --- | --- | --- |
| `/` | outdoor living solutions UAE | luxury pergola Dubai, aluminium pergola UAE |
| `/pergolas/` | aluminium pergola UAE | pergola Dubai, garden pergola UAE, pergola installation Dubai |
| `/pergolas/bioclimatic-louvered-pergola/` | bioclimatic pergola UAE | louvred pergola Dubai, motorised pergola Dubai |
| `/pergolas/aluminium-pergola/` | aluminium pergola Dubai | garden / pool / rooftop / car park pergola |
| `/pergolas/glass-roof-pergola/` | glass roof pergola Dubai | glass canopy terrace |
| `/glass-rooms/` | glass enclosures UAE | glass room Dubai, sunroom Dubai |
| `/sliding-glass-walls/` | sliding glass walls Dubai | minimal sliding doors, folding glass doors |
| `/guides/pergola-cost-dubai/` | pergola price Dubai | pergola cost per m² UAE |
| `/guides/pergola-permit-noc-dubai/` | pergola NOC Dubai | community approval pergola |
| `/guides/bioclimatic-vs-fixed-vs-retractable/` | bioclimatic vs retractable pergola | best pergola for Dubai heat, retractable pergola Dubai |
| `/guides/glass-room-uae-heat/` | glass room UAE summer | solar control glass, AC glass room |
| `/guides/pergola-maintenance-uae/` | pergola maintenance Dubai | cleaning louvres, sand |
| `/projects/` | pergola projects Dubai | |
| `/areas/` | pergola installation Dubai | Abu Dhabi, Sharjah, Ajman |

Not created on purpose: a separate "motorized / retractable pergola" product page (product not yet confirmed by the
owner) and per-community location pages (would be thin doorway pages). Add them only with real content.

## Technical SEO implemented (checked automatically on every build)
- Unique `<title>` (≤ 65 chars) and meta description (70–165 chars) per page; build fails on duplicates.
- Exactly one H1 per page; semantic `header/nav/main/article/section/footer`; logical H2/H3.
- Canonical URL on every page (`https://ecosmartline.ae/...` with trailing slash); hreflang `en-ae` + `x-default`.
- XML sitemap (`/sitemap.xml`) of indexable pages; `robots.txt` with sitemap line, `/api/` and `/thank-you/` disallowed.
- `noindex` on thank-you and 404; proper `ErrorDocument 404`.
- Breadcrumbs (visible + `BreadcrumbList`).
- JSON-LD: `Organization`, `HomeAndConstructionBusiness` (LocalBusiness), `WebSite`, `Service` per system page,
  `Article` for guides, `FAQPage` only where the same Q&A is visible on the page. Build validates JSON-LD parses.
- Open Graph + Twitter cards with a 1200×630 share image.
- Clean URLs; 301s from HTTP/www and from old-site URLs (`public/.htaccess`).
- All images have alt text (build fails otherwise); photos served as AVIF/WebP with `srcset`.
- Fully server-rendered HTML (no client-side rendering), so Google, Bing and AI crawlers see all content.
- Internal links checked at build; weekly live audit (`scripts/seo-audit.mjs`) checks status, canonical, metadata,
  noindex, broken links and HTTP→HTTPS/www redirects, and opens a GitHub issue if anything breaks.

## Performance — live site (Lighthouse 12, mobile, GitHub Actions, 8 Dec 2026)
| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| Home | 100 | 100 | 100 | 100 | 1.4 s | 0 |
| Bioclimatic pergola | 100 | 100 | 100 | 100 | 1.4 s | 0 |
| Glass rooms | 100 | 100 | 100 | 100 | 1.3 s | 0 |
| Contact | 100 | 100 | 100 | 100 | 1.3 s | 0 |

Live SEO audit (same day): 19 sitemap URLs, 27 internal links, 0 errors, 0 warnings.

## Performance — local build (mobile, 7 Dec 2026, before server compression/caching)
| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | 99 | 100 | 100 | 100 | 2.0 s | 0 | 10 ms |
| Bioclimatic pergola | 99 | 100 | 100 | 100 | 2.0 s | 0 | 10 ms |
| Contact | 99 | 100 | 100 | 100 | 2.0 s | 0 | 0 ms |
| Pergola cost guide | 99 | 100 | 100 | 100 | 2.0 s | 0 | 0 ms |

Production adds Brotli/GZIP and one-year immutable caching for hashed assets via `.htaccess`. Re-run PageSpeed
Insights on the live URL after launch (monthly Lighthouse runs automatically in GitHub Actions).

## Google & Bing checklist (after launch)
- [ ] Google Search Console: add **Domain property** `ecosmartline.ae` (DNS TXT) or URL-prefix with the meta tag
      (put the code in `src/site.config.mjs › tracking.googleVerification`). Use the existing Google account that
      owns ecopergola.ae's property; do not create duplicates.
- [ ] Submit `https://ecosmartline.ae/sitemap.xml`.
- [ ] URL Inspection on `/`, `/pergolas/bioclimatic-louvered-pergola/`, `/glass-rooms/` → Request indexing.
- [ ] Check Pages report for "Duplicate without user-selected canonical" or "Crawled – not indexed" after 2–3 weeks.
- [ ] Old URLs from the previous ecosmartline.ae site: confirm they 301 (Pages › Not found list).
- [ ] Bing Webmaster Tools: **Import from Google Search Console** (fastest), or add `msvalidate.01` code to
      `tracking.bingVerification`. Submit sitemap. Enable IndexNow if offered.
- [ ] GA4: create a web data stream for ecosmartline.ae in the existing GA account; put the `G-` id (or a GTM
      container id) in `tracking`. Mark `generate_lead`, `whatsapp_click` and `call_click` as key events.
- [ ] Microsoft Clarity: only if approved; add the project id to `tracking.clarity`.
- [ ] Google Business Profile: link the website if the business profile for Eco Smart Line exists (do not create a
      second profile at the same address without checking Google's guidelines).

## Ethical link building (do not automate)
Supplier/system-brand dealer listings · Houzz and ArchiExpo company profiles · Dubai interior design and
landscaping directories · project write-ups shared with developers/architects you worked with · natural links from
the sister sites' relevant pages (not sitewide footer links).
