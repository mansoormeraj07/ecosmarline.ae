import { site, services, serviceOptions, emirates } from '../site.config.mjs';
import { esc, attr, h, urlFor } from './html.mjs';
import { artFor } from './art.mjs';

// ---------- assets (filled in by the build with hashed file names) ----------
export const assets = { css: '/assets/site.css', js: '/assets/site.js', images: {} };

// ---------- icons (simple line icons, no clipart) ----------
const icon = {
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 6h18v12H3z"/><path d="m3 7 9 6 9-6"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  clock: '<svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
};
export { icon };

export const logo = (cls = '') => `<span class="logo ${cls}"><span class="logo-word">ECO SMART</span><span class="logo-line"> </span><span class="logo-word logo-word--light">LINE</span></span>`;

// ---------- images ----------
// picture('hero-louvre', 'alt', { sizes, eager, art: 'louvre' })
export function picture(key, alt, { sizes = '100vw', eager = false, art = 'louvre', cls = '' } = {}) {
  const img = assets.images[key];
  if (!img) {
    // Fallback: illustration, clearly an illustration.
    return `<div class="art-wrap ${cls}">${artFor[art] || artFor.louvre}</div>`;
  }
  const srcset = (fmt) => img.widths.map((w) => `${img.base}-${w}.${fmt} ${w}w`).join(', ');
  const largest = img.widths[img.widths.length - 1];
  const fallbackW = img.widths.find((w) => w >= 1200) || largest;
  return h`<picture class="${cls}">
    <source type="image/avif" srcset="${srcset('avif')}" sizes="${sizes}">
    <source type="image/webp" srcset="${srcset('webp')}" sizes="${sizes}">
    <img src="${img.base}-${fallbackW}.webp" alt="${attr(alt)}" width="${img.width}" height="${img.height}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
  </picture>`;
}

// ---------- head ----------
function head(page) {
  const canonical = site.url + urlFor(page.path);
  const ogImage = site.url + (page.ogImage || '/assets/og-default.jpg');
  const t = site.tracking;
  const robots = page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1';
  return h`<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${attr(page.description)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en-ae" href="${canonical}">
<link rel="alternate" hreflang="x-default" href="${canonical}">
<meta name="theme-color" content="#F4F1EA">
<meta property="og:type" content="${page.ogType || 'website'}">
<meta property="og:site_name" content="${site.name}">
<meta property="og:locale" content="${site.locale}">
<meta property="og:title" content="${attr(page.ogTitle || page.title)}">
<meta property="og:description" content="${attr(page.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(page.ogTitle || page.title)}">
<meta name="twitter:description" content="${attr(page.description)}">
<meta name="twitter:image" content="${ogImage}">
${t.googleVerification && `<meta name="google-site-verification" content="${attr(t.googleVerification)}">`}
${t.bingVerification && `<meta name="msvalidate.01" content="${attr(t.bingVerification)}">`}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/fraunces-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/inter-400.woff2" as="font" type="font/woff2" crossorigin>
${page.preloadImage && `<link rel="preload" as="image" type="image/avif" imagesrcset="${page.preloadImage}" imagesizes="100vw" fetchpriority="high">`}
<link rel="stylesheet" href="${assets.css}">
${(page.schema || []).map((s) => `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`)}
${t.gtm && `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${t.gtm}');</script>`}
${!t.gtm && t.ga4 && `<script async src="https://www.googletagmanager.com/gtag/js?id=${t.ga4}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${t.ga4}');</script>`}
${t.clarity && `<script>(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${t.clarity}");</script>`}
</head>`;
}

// ---------- header / navigation ----------
const nav = [
  {
    label: 'Pergolas',
    href: '/pergolas/',
    mega: {
      intro: 'Aluminium pergolas engineered for heat, sand and the occasional winter downpour.',
      links: [
        { href: '/pergolas/bioclimatic-louvered-pergola/', label: 'Bioclimatic louvred pergola', note: 'Motorised blades that open, tilt and close' },
        { href: '/pergolas/aluminium-pergola/', label: 'Fixed aluminium pergola', note: 'Slatted or solid roofs, zero moving parts' },
        { href: '/pergolas/glass-roof-pergola/', label: 'Glass-roof pergola', note: 'Rain cover that keeps the daylight' },
        { href: '/pergolas/', label: 'Compare all pergolas', note: 'Which system suits your space' },
      ],
    },
  },
  {
    label: 'Glass',
    href: '/glass-rooms/',
    mega: {
      intro: 'Enclose a terrace, open a living room to the garden, or both.',
      links: [
        { href: '/glass-rooms/', label: 'Glass rooms & enclosures', note: 'Year-round rooms in aluminium and glass' },
        { href: '/sliding-glass-walls/', label: 'Sliding & folding glass walls', note: 'Slim frames, wide openings' },
      ],
    },
  },
  { label: 'Projects', href: '/projects/' },
  { label: 'Guides', href: '/guides/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

function header(page) {
  const current = urlFor(page.path);
  const isActive = (href) => (href === '/' ? current === '/' : current.startsWith(href)) ? ' aria-current="page"' : '';
  return h`<a class="skip" href="#main">Skip to content</a>
<header class="site-header" data-header>
  <div class="wrap header-inner">
    <a class="brand" href="/" title="${site.name} home">${logo()}</a>
    <nav class="main-nav" aria-label="Main">
      <ul>
        ${nav.map(
          (item) => h`<li class="${item.mega ? 'has-mega' : ''}">
            <a href="${item.href}"${isActive(item.href)}${item.mega ? ' aria-haspopup="true"' : ''}>${item.label}</a>
            ${item.mega && h`<div class="mega"><div class="wrap mega-inner">
              <p class="mega-intro">${item.mega.intro}</p>
              <ul class="mega-links">${item.mega.links.map((l) => `<li><a href="${l.href}"><span>${l.label}</span><small>${l.note}</small></a></li>`)}</ul>
            </div></div>`}
          </li>`
        )}
      </ul>
    </nav>
    <div class="header-cta">
      <a class="header-phone" href="tel:${site.phoneE164}" aria-label="Call ${site.phoneDisplay}" data-track="call_click">${icon.phone}<span>${site.phoneDisplay}</span></a>
      <a class="btn btn--small" href="/contact/#quote" data-track="quote_cta">Get a quote</a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" data-menu-toggle><span class="sr-only">Menu</span><i></i><i></i></button>
    </div>
  </div>
  <div class="mobile-menu" id="mobile-menu" hidden data-mobile-menu>
    <nav aria-label="Mobile">
      <ul>
        <li><a href="/">Home</a></li>
        ${nav.map((item) => h`<li><a href="${item.href}">${item.label}</a>${item.mega && h`<ul>${item.mega.links.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`)}</ul>`}</li>`)}
      </ul>
      <div class="mobile-cta">
        <a class="btn" href="/contact/#quote">Request a quote</a>
        <a class="btn btn--ghost" href="${site.whatsapp}" target="_blank" rel="noopener" data-track="whatsapp_click">${icon.wa} WhatsApp</a>
        <a class="btn btn--ghost" href="tel:${site.phoneE164}" data-track="call_click">${icon.phone} ${site.phoneDisplay}</a>
      </div>
    </nav>
  </div>
</header>`;
}

// ---------- breadcrumbs ----------
export function breadcrumbs(trail) {
  if (!trail || trail.length < 2) return '';
  return h`<nav class="crumbs wrap" aria-label="Breadcrumb"><ol>${trail.map((c, i) =>
    i === trail.length - 1 ? `<li><span aria-current="page">${esc(c.name)}</span></li>` : `<li><a href="${c.href}">${esc(c.name)}</a></li>`
  )}</ol></nav>`;
}

// ---------- shared blocks ----------
export const ctaBand = ({ title = 'Planning an outdoor space?', text = 'Send a few photos and rough sizes on WhatsApp. We reply with the right system, an approach for your site and the next step for a free survey.' } = {}) => h`
<section class="cta-band" aria-label="Request a quote">
  <div class="wrap cta-band-inner reveal">
    <div>
      <p class="eyebrow">Free site survey in Dubai</p>
      <h2>${title}</h2>
      <p>${text}</p>
    </div>
    <div class="cta-actions">
      <a class="btn btn--light" href="/contact/#quote" data-track="quote_cta">Request a quote ${icon.arrow}</a>
      <a class="btn btn--outline-light" href="${site.whatsapp}?text=${encodeURIComponent('Hello Eco Smart Line, I would like a quote for an outdoor project.')}" target="_blank" rel="noopener" data-track="whatsapp_click">${icon.wa} WhatsApp us</a>
    </div>
  </div>
</section>`;

export function faqBlock(faqs, { title = 'Frequently asked questions', id = 'faq' } = {}) {
  if (!faqs?.length) return '';
  return h`<section class="section faq" id="${id}" aria-labelledby="${id}-title">
  <div class="wrap faq-grid">
    <div class="faq-head reveal"><p class="eyebrow">FAQ</p><h2 id="${id}-title">${title}</h2><p class="muted">Can't see your question? <a href="${site.whatsapp}" target="_blank" rel="noopener">Ask us on WhatsApp</a>.</p></div>
    <div class="faq-list">
      ${faqs.map((f) => h`<details class="faq-item reveal"><summary><h3>${esc(f.q)}</h3><span class="plus" aria-hidden="true"></span></summary><div class="faq-a">${f.a}</div></details>`)}
    </div>
  </div>
</section>`;
}

export function quoteForm({ compact = false, preset = '' } = {}) {
  return h`<form class="quote-form ${compact ? 'quote-form--compact' : ''}" action="/api/quote.php" method="post" novalidate data-quote-form>
  <input type="hidden" name="csrf" value="" data-csrf>
  <input type="hidden" name="ts" value="" data-ts>
  <input type="hidden" name="page" value="">
  <div class="hp" aria-hidden="true"><label>Leave this empty<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
  <div class="field-row">
    <div class="field"><label for="f-name">Full name <span aria-hidden="true">*</span></label><input id="f-name" name="name" type="text" autocomplete="name" required maxlength="100"></div>
    <div class="field"><label for="f-phone">Phone / WhatsApp <span aria-hidden="true">*</span></label><input id="f-phone" name="phone" type="tel" autocomplete="tel" required maxlength="25" placeholder="+971 5x xxx xxxx"></div>
  </div>
  <div class="field-row">
    <div class="field"><label for="f-email">Email <span aria-hidden="true">*</span></label><input id="f-email" name="email" type="email" autocomplete="email" required maxlength="150"></div>
    <div class="field"><label for="f-location">Location <span aria-hidden="true">*</span></label>
      <select id="f-location" name="location" required><option value="">Select emirate</option>${emirates.map((e) => `<option>${e}</option>`)}</select></div>
  </div>
  <div class="field"><label for="f-service">Service you're interested in <span aria-hidden="true">*</span></label>
    <select id="f-service" name="service" required><option value="">Choose a service</option>${serviceOptions.map((s) => `<option${s === preset ? ' selected' : ''}>${esc(s)}</option>`)}</select></div>
  <div class="field"><label for="f-message">Tell us about the space</label><textarea id="f-message" name="message" rows="${compact ? 3 : 5}" maxlength="3000" placeholder="Approximate size, villa or rooftop, community name, timeline…"></textarea></div>
  <p class="form-note">We use your details only to reply to this enquiry. See our <a href="/privacy/">privacy notice</a>.</p>
  <button class="btn" type="submit">Send enquiry ${icon.arrow}</button>
  <p class="form-status" role="status" aria-live="polite" data-form-status></p>
</form>`;
}

// ---------- footer ----------
function footer() {
  const year = new Date().getFullYear();
  return h`<footer class="site-footer">
  <div class="wrap footer-top">
    <div class="footer-brand">
      <a href="/" class="brand" title="${site.name} home">${logo('logo--light')}</a>
      <p>${site.tagline}. Pergolas, glass rooms and sliding glass walls, designed, fabricated and installed from our Dubai workshop.</p>
      <div class="footer-cta">
        <a class="btn btn--light btn--small" href="/contact/#quote">Get a quote</a>
        <a class="btn btn--outline-light btn--small" href="${site.whatsapp}" target="_blank" rel="noopener" data-track="whatsapp_click">${icon.wa} WhatsApp</a>
      </div>
    </div>
    <div>
      <h2 class="footer-h">Systems</h2>
      <ul>${services.map((s) => `<li><a href="/${s.slug}/">${s.label}</a></li>`)}<li><a href="/pergolas/">Compare pergolas</a></li></ul>
    </div>
    <div>
      <h2 class="footer-h">Company</h2>
      <ul><li><a href="/about/">About</a></li><li><a href="/projects/">Projects</a></li><li><a href="/guides/">Buying guides</a></li><li><a href="/areas/">Areas we serve</a></li><li><a href="/faq/">FAQ</a></li><li><a href="/contact/">Contact</a></li></ul>
    </div>
    <div>
      <h2 class="footer-h">Visit or call</h2>
      <ul class="footer-contact">
        <li>${icon.pin}<span>${site.address.street}, ${site.address.locality}, UAE<br>${site.address.poBox}</span></li>
        <li>${icon.phone}<a href="tel:${site.phoneE164}" data-track="call_click">${site.phoneDisplay}</a></li>
        <li>${icon.mail}<a href="mailto:${site.emailDisplay}">${site.emailDisplay}</a></li>
        <li>${icon.clock}<span>${site.hours.days}<br>8:00 am – 6:00 pm</span></li>
      </ul>
    </div>
  </div>
  <div class="wrap footer-bottom">
    <p>© ${year} ${site.name}. ${site.legalNote}.</p>
    <p class="footer-sister">Also from our group: ${site.sister.map((s) => `<a href="${s.url}" rel="noopener">${s.name}</a>`).join(' · ')}</p>
    <p><a href="/privacy/">Privacy</a> · <a href="/sitemap.xml">Sitemap</a> · Developed by <a href="${site.developer.url}" target="_blank" rel="noopener">${site.developer.name}</a> · <a href="tel:${site.developer.phone.replace(/\s/g, '')}">${site.developer.phone}</a></p>
  </div>
</footer>
<div class="float-cta" aria-label="Quick contact">
  <a class="float-btn float-btn--call" href="tel:${site.phoneE164}" aria-label="Call ${site.phoneDisplay}" data-track="call_click">${icon.phone}</a>
  <a class="float-btn float-btn--wa" href="${site.whatsapp}?text=${encodeURIComponent('Hello Eco Smart Line, I have a question about an outdoor project.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" data-track="whatsapp_click">${icon.wa}</a>
</div>`;
}

// ---------- full document ----------
export function render(page) {
  return `<!doctype html>
<html lang="${site.lang}" dir="ltr">
${head(page)}
<body class="${page.bodyClass || ''}">
${site.tracking.gtm ? `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${site.tracking.gtm}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>` : ''}
${header(page)}
<main id="main">
${breadcrumbs(page.breadcrumbs)}
${page.body}
</main>
${footer()}
<script src="${assets.js}" defer></script>
</body>
</html>
`;
}
