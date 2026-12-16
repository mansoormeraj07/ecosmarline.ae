import { site } from '../site.config.mjs';
import { h } from '../lib/html.mjs';
import { icon, picture, faqBlock, ctaBand, quoteForm } from '../lib/layout.mjs';
import { cards, processSection } from '../lib/templates.mjs';
import { artFor } from '../lib/art.mjs';
import * as schema from '../lib/schema.mjs';

const faqs = [
  {
    q: 'Which pergola works best in Dubai summer heat?',
    a: '<p>For most villas we recommend a bioclimatic (louvred) aluminium pergola. The blades close to block direct sun and open to let trapped hot air escape, which a fixed solid roof cannot do. Where you only need shade and want zero moving parts, a fixed slatted aluminium pergola is the simpler option. Our <a href="/guides/bioclimatic-vs-fixed-vs-retractable/">comparison guide</a> explains the trade-offs.</p>',
  },
  {
    q: 'Do I need approval before installing a pergola or glass room?',
    a: '<p>Usually yes. Most Dubai communities ask for a no-objection certificate (NOC) from the master developer or owners association, and some structures also need a permit from the licensing authority. We prepare the drawings these applications ask for. Read the <a href="/guides/pergola-permit-noc-dubai/">pergola NOC guide</a> for the steps.</p>',
  },
  {
    q: 'Do you work outside Dubai?',
    a: '<p>Yes. We are based in Al Quoz, Dubai, and take on projects across the UAE. For sites outside Dubai, share your location on WhatsApp and we will confirm survey and installation scheduling.</p>',
  },
  {
    q: 'How do I get a price?',
    a: `<p>Send photos of the space and rough dimensions on <a href="${site.whatsapp}" target="_blank" rel="noopener">WhatsApp</a> or through the quote form. We give you an indicative range first, then a fixed quotation after a free site survey.</p>`,
  },
];

const systems = [
  { href: '/pergolas/bioclimatic-louvered-pergola/', kicker: '01 · Pergola', title: 'Bioclimatic louvred pergola', text: 'Motorised aluminium blades that tilt for shade, open for air and close against rain.', figure: picture('svc-louvre', 'Bioclimatic louvred aluminium pergola', { art: 'louvre', sizes: '(min-width: 960px) 33vw, 100vw' }), more: 'View system' },
  { href: '/pergolas/aluminium-pergola/', kicker: '02 · Pergola', title: 'Fixed aluminium pergola', text: 'Slatted or solid roofs in powder-coated aluminium. Clean lines, no maintenance worries.', figure: picture('svc-fixed', 'Fixed aluminium slatted pergola', { art: 'fixed', sizes: '(min-width: 960px) 33vw, 100vw' }), more: 'View system' },
  { href: '/pergolas/glass-roof-pergola/', kicker: '03 · Pergola', title: 'Glass-roof pergola', text: 'Laminated glass on a slim aluminium frame: rain cover that keeps the daylight.', figure: picture('svc-glassroof', 'Glass-roof aluminium pergola', { art: 'glassRoof', sizes: '(min-width: 960px) 33vw, 100vw' }), more: 'View system' },
  { href: '/glass-rooms/', kicker: '04 · Glass', title: 'Glass rooms & enclosures', text: 'Turn a terrace into a room you can use in every season, with the right glass for UAE sun.', figure: picture('svc-glassroom', 'Aluminium and glass room enclosure', { art: 'glassRoom', sizes: '(min-width: 960px) 33vw, 100vw' }), more: 'View system' },
  { href: '/sliding-glass-walls/', kicker: '05 · Glass', title: 'Sliding & folding glass walls', text: 'Slim-frame sliding and folding doors that open the living room to the garden.', figure: picture('svc-sliding', 'Slim sliding glass walls opening to a terrace', { art: 'sliding', sizes: '(min-width: 960px) 33vw, 100vw' }), more: 'View system' },
];

export default {
  path: '',
  title: 'Luxury Pergolas Dubai & Glass Rooms UAE | Eco Smart Line',
  description: 'Bioclimatic and aluminium pergolas, glass rooms and sliding glass walls for UAE villas and terraces. Designed and built in our Dubai workshop. Free site survey.',
  bodyClass: 'home',
  priority: 1.0,
  schema: [schema.organization(), schema.localBusiness(), schema.website(), schema.faqPage(faqs)],
  body: h`
<section class="hero">
  <div class="wrap hero-inner">
    <div class="hero-text">
      <p class="eyebrow">Outdoor architecture · Dubai &amp; the UAE</p>
      <h1>Pergolas and glass rooms <em>made for the UAE climate</em></h1>
      <p class="lead">Bioclimatic pergolas, glass enclosures and slim sliding walls, designed around how you actually use your terrace, fabricated in our Al Quoz workshop and installed by our own crew.</p>
      <div class="hero-actions">
        <a class="btn" href="/contact/#quote" data-track="quote_cta">Request a quote ${icon.arrow}</a>
        <a class="btn btn--ghost" href="${site.whatsapp}?text=${encodeURIComponent('Hello Eco Smart Line, I would like advice on a pergola or glass room.')}" target="_blank" rel="noopener" data-track="whatsapp_click">${icon.wa} Chat on WhatsApp</a>
      </div>
      <dl class="hero-facts">
        <div><dt>${site.facts.years}</dt><dd>${site.facts.yearsNote}</dd></div>
        <div><dt>In-house</dt><dd>workshop and installation crew</dd></div>
        <div><dt>Free</dt><dd>site survey and measurement</dd></div>
      </dl>
    </div>
    <figure class="hero-art">
      <div class="hero-panel">
        <span class="hero-panel-tag">Bioclimatic roof</span>
        ${artFor.louvre}
        <div class="hero-panel-legend"><span>Closed: shade &amp; rain cover</span><span>Open: air &amp; sky</span></div>
      </div>
      <figcaption class="fig-note">Illustration of a louvred roof cycling from closed to open.</figcaption>
    </figure>
  </div>
</section>

<section class="section intro">
  <div class="wrap intro-grid">
    <p class="intro-big reveal">Most outdoor spaces in the UAE go unused from May to October. The right structure changes that: shade that moves with the sun, air that keeps moving, and glass that blocks heat instead of trapping it.</p>
    <div class="intro-side reveal">
      <p>Eco Smart Line is the outdoor-living studio of <a href="https://ecopergola.ae/" rel="noopener">Eco Pergola</a>, a Dubai aluminium and glass group with its own workshop. We focus on one thing: structures that make terraces, gardens, rooftops and poolsides comfortable for more months of the year.</p>
      <a class="text-link" href="/about/">About the studio ${icon.arrow}</a>
    </div>
  </div>
</section>

<section class="section systems" aria-labelledby="systems-title">
  <div class="wrap">
    <div class="section-head reveal"><p class="eyebrow">Systems</p><h2 id="systems-title">Five systems, one team</h2><p class="lead">Every system is aluminium and glass, finished in powder coat and built to your measurements, never off the shelf.</p></div>
    ${cards(systems, 'cards--systems')}
  </div>
</section>

<section class="section climate" aria-labelledby="climate-title">
  <div class="wrap climate-grid">
    <div class="section-head reveal"><p class="eyebrow">Designed for here</p><h2 id="climate-title">What UAE weather asks of an outdoor structure</h2></div>
    <ul class="climate-list">
      <li class="reveal"><span class="num">01</span><h3>Heat and UV</h3><p>Surface temperatures on dark finishes can be far above air temperature in July. We help you choose finishes, ventilation and, for glass, solar-control or low-e units so the space stays usable.</p></li>
      <li class="reveal"><span class="num">02</span><h3>Sand and dust</h3><p>Louvre systems with accessible gutters, sealed motors and smooth profiles are easier to rinse clean. We design for maintenance, not only for the photo.</p></li>
      <li class="reveal"><span class="num">03</span><h3>Short, heavy rain</h3><p>Winter storms arrive fast. Integrated gutters, downpipes hidden in the posts and a fall towards drainage keep water off the terrace and away from the house.</p></li>
      <li class="reveal"><span class="num">04</span><h3>Wind and coast</h3><p>Rooftops and beachfront homes see stronger gusts and salt air. Structural sizing, anchoring and fixings are chosen for the site, and wind sensors can close louvres automatically.</p></li>
    </ul>
  </div>
</section>

${processSection()}

<section class="section proof" aria-labelledby="proof-title">
  <div class="wrap proof-grid">
    <div class="reveal">
      <p class="eyebrow">Why clients choose us</p>
      <h2 id="proof-title">One workshop, one crew, one point of contact</h2>
      <p class="lead">You deal with the people who measure, build and install. That is how drawings, finishes and handover stay consistent.</p>
      <a class="text-link" href="/projects/">See projects ${icon.arrow}</a>
    </div>
    <ul class="proof-list">
      <li class="reveal"><h3>Own fabrication in Al Quoz</h3><p>Profiles are cut, assembled and checked in our Dubai workshop before they reach your home.</p></li>
      <li class="reveal"><h3>Approval-ready drawings</h3><p>We prepare the drawings most community NOC applications ask for, so your project does not stall at paperwork.</p></li>
      <li class="reveal"><h3>Honest specifications</h3><p>Sizes, spans, glass and motor options are confirmed in writing for your site. No vague "fully waterproof" promises.</p></li>
      <li class="reveal"><h3>After-sales care</h3><p>Seal checks, motor servicing and cleaning advice after handover, from the same team.</p></li>
    </ul>
  </div>
</section>

<section class="section guides-teaser" aria-labelledby="guides-title">
  <div class="wrap">
    <div class="section-head reveal"><p class="eyebrow">Buying guides</p><h2 id="guides-title">Plan it properly</h2></div>
    ${cards([
      { href: '/guides/pergola-cost-dubai/', kicker: 'Guide', title: 'What decides the price of a pergola in Dubai', more: 'Read' },
      { href: '/guides/pergola-permit-noc-dubai/', kicker: 'Guide', title: 'Pergola and glass room approvals (NOC) explained', more: 'Read' },
      { href: '/guides/bioclimatic-vs-fixed-vs-retractable/', kicker: 'Guide', title: 'Bioclimatic vs fixed vs retractable pergolas', more: 'Read' },
    ], 'cards--text')}
  </div>
</section>

${faqBlock(faqs)}

<section class="section quote-section" id="quote" aria-labelledby="home-quote-title">
  <div class="wrap quote-inner">
    <div class="reveal">
      <p class="eyebrow">Start here</p>
      <h2 id="home-quote-title">Tell us about your space</h2>
      <p class="lead">A few details are enough to start. We reply within one working day with next steps and a time for a free survey.</p>
    </div>
    <div class="reveal">${quoteForm()}</div>
  </div>
</section>
`,
};
