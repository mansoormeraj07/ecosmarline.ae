import { site } from '../site.config.mjs';
import { esc, h } from './html.mjs';
import { picture, faqBlock, ctaBand, icon, quoteForm } from './layout.mjs';

export const processSteps = [
  { t: 'Free site survey', d: 'We visit, measure, check walls, slab and drainage, and talk through how you want to use the space.' },
  { t: 'Design & drawings', d: 'You receive a proposal with the system, sizes and finish. Approved designs get shop drawings, and drawings for your community NOC where needed.' },
  { t: 'Workshop fabrication', d: 'Profiles are cut, assembled and finished in our Al Quoz workshop, so dimensions are checked before anything reaches site.' },
  { t: 'Installation', d: 'Our own crew installs, anchors and seals. Typical residential installs take days, not weeks, once materials are ready.' },
  { t: 'Testing & handover', d: 'Motors, sensors, drainage and seals are tested with you. You get care instructions and a single number to call.' },
];

export function processSection({ title = 'How a project runs', intro = 'One team from first visit to handover. No subcontracted installers.' } = {}) {
  return h`<section class="section process" aria-labelledby="process-title">
  <div class="wrap">
    <div class="section-head reveal"><p class="eyebrow">Process</p><h2 id="process-title">${title}</h2><p class="lead">${intro}</p></div>
    <ol class="steps">
      ${processSteps.map((s, i) => `<li class="step reveal" style="--d:${i}"><span class="step-n">${String(i + 1).padStart(2, '0')}</span><h3>${s.t}</h3><p>${s.d}</p></li>`)}
    </ol>
  </div>
</section>`;
}

// Generic two-column text + figure block.
export const split = ({ eyebrow, title, html, figure, reverse = false, id }) => h`
<section class="section split ${reverse ? 'split--rev' : ''}"${id ? ` id="${id}"` : ''}>
  <div class="wrap split-inner">
    <div class="split-text reveal">${eyebrow && `<p class="eyebrow">${eyebrow}</p>`}<h2>${title}</h2>${html}</div>
    <div class="split-fig reveal">${figure}</div>
  </div>
</section>`;

export const specTable = (rows, caption) => h`
<div class="spec-wrap reveal"><table class="spec">
  ${caption && `<caption>${caption}</caption>`}
  <tbody>${rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`)}</tbody>
</table></div>`;

export const cards = (items, cls = '') => h`
<ul class="cards ${cls}">${items.map(
  (c, i) => h`<li class="card reveal" style="--d:${i % 4}">
    ${c.href ? `<a href="${c.href}" class="card-link">` : '<div class="card-link">'}
      ${c.figure && `<div class="card-fig">${c.figure}</div>`}
      <div class="card-body">
        ${c.kicker && `<p class="card-kicker">${c.kicker}</p>`}
        <h3>${c.title}</h3>
        ${c.text && `<p>${c.text}</p>`}
        ${c.href && `<span class="card-more">${c.more || 'Explore'} ${icon.arrow}</span>`}
      </div>
    ${c.href ? '</a>' : '</div>'}
  </li>`
)}</ul>`;

// Standard product/service page.
export function servicePage(p) {
  return h`
<section class="page-hero">
  <div class="wrap page-hero-inner">
    <div class="page-hero-text">
      <p class="eyebrow">${p.eyebrow}</p>
      <h1>${p.h1}</h1>
      <p class="lead">${p.lead}</p>
      <div class="hero-actions">
        <a class="btn" href="#quote" data-track="quote_cta">Request a quote ${icon.arrow}</a>
        <a class="btn btn--ghost" href="${site.whatsapp}?text=${encodeURIComponent(`Hello, I'm interested in ${p.waTopic || p.h1}.`)}" target="_blank" rel="noopener" data-track="whatsapp_click">${icon.wa} WhatsApp</a>
      </div>
      ${p.highlights && `<ul class="chips">${p.highlights.map((x) => `<li>${x}</li>`).join("")}</ul>`}
    </div>
    <div class="page-hero-fig">${picture(p.image, p.imageAlt, { eager: true, art: p.art, sizes: '(min-width: 960px) 50vw, 100vw' })}${p.figCaption ? `<p class="fig-note">${p.figCaption}</p>` : ''}</div>
  </div>
</section>
${p.sections.join('\n')}
${processSection()}
${faqBlock(p.faqs)}
${p.related && h`<section class="section related"><div class="wrap"><div class="section-head reveal"><p class="eyebrow">Related</p><h2>Often planned together</h2></div>${cards(p.related)}</div></section>`}
<section class="section quote-section" id="quote" aria-labelledby="quote-title">
  <div class="wrap quote-inner">
    <div class="reveal">
      <p class="eyebrow">Quotation</p>
      <h2 id="quote-title">Get a quote for ${esc(p.quoteTopic || p.short)}</h2>
      <p class="lead">Tell us where and roughly how big. We reply within one working day, usually much sooner on WhatsApp.</p>
      <ul class="contact-points">
        <li>${icon.wa}<a href="${site.whatsapp}" target="_blank" rel="noopener" data-track="whatsapp_click">WhatsApp ${site.phoneDisplay}</a></li>
        <li>${icon.phone}<a href="tel:${site.phoneE164}" data-track="call_click">Call ${site.phoneDisplay}</a></li>
        <li>${icon.clock}<span>${site.hours.days}, 8 am – 6 pm</span></li>
      </ul>
    </div>
    <div class="reveal">${quoteForm({ preset: p.formPreset })}</div>
  </div>
</section>`;
}

export const prose = (html) => `<section class="section"><div class="wrap prose reveal">${html}</div></section>`;

export { ctaBand };
