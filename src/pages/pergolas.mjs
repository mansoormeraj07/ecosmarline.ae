import { site } from '../site.config.mjs';
import { h } from '../lib/html.mjs';
import { icon, picture } from '../lib/layout.mjs';
import { servicePage, split, specTable, cards, processSection } from '../lib/templates.mjs';
import { faqBlock, ctaBand } from '../lib/layout.mjs';
import * as schema from '../lib/schema.mjs';

const crumbsBase = [{ name: 'Home', href: '/' }, { name: 'Pergolas', href: '/pergolas/' }];

const withSchema = (page) => {
  const trail = page.breadcrumbs;
  page.schema = [
    schema.service({ name: page.serviceName, description: page.description, path: page.path }),
    schema.breadcrumbList(trail),
    schema.faqPage(page.faqs),
  ].filter(Boolean);
  return page;
};

// ---------------------------------------------------------------- Bioclimatic
const bioFaqs = [
  { q: 'What is a bioclimatic pergola?', a: '<p>A bioclimatic pergola has a roof of aluminium blades (louvres) that rotate on their own axis, usually by motor. Partly open, they shade while letting hot air rise out. Fully closed, the blades interlock and channel rain into a gutter in the frame and down through the posts.</p>' },
  { q: 'Does a closed louvred roof keep rain out?', a: '<p>Closed louvres shed rain into the integrated gutters, and that is what they are designed to do. Very heavy, wind-driven rain can still reach the sides of an open structure. If you need a fully weather-tight room, combine the pergola with glass sliding walls or consider a <a href="/glass-rooms/">glass room</a>.</p>' },
  { q: 'Can the louvres close automatically when it rains or gets windy?', a: '<p>Yes, where the chosen motor system supports it. Rain and wind sensors can be added so the roof closes at the first drops or moves to a safe position in strong gusts. We confirm the options available for your system in the quotation.</p>' },
  { q: 'Can I add lighting, heaters or side screens?', a: '<p>Yes. LED strips can be integrated into the frame or blades, and side screens or glass walls can be added to one or more sides. Plan these at design stage so cable routes and fixings are hidden. See <a href="/guides/pergola-lighting-cooling-uae/">pergola lighting and cooling</a>.</p>' },
  { q: 'Is a bioclimatic pergola worth it over a fixed pergola?', a: '<p>If you want to use the space in different conditions — open sky on a winter evening, full shade at midday, cover in rain — yes. If you only need permanent shade, a <a href="/pergolas/aluminium-pergola/">fixed aluminium pergola</a> costs less and has no moving parts.</p>' },
  { q: 'How do I maintain it?', a: '<p>Rinse the blades and gutters with fresh water every few weeks in dusty months, keep the downpipe outlets clear, and avoid abrasive cleaners on the powder coat. We recommend an annual check of seals and motor. See our <a href="/guides/pergola-maintenance-uae/">maintenance guide</a>.</p>' },
];

const bioclimatic = withSchema({
  path: 'pergolas/bioclimatic-louvered-pergola',
  serviceName: 'Bioclimatic louvred pergola installation',
  title: 'Bioclimatic Pergola Dubai | Louvered Roof UAE | Eco Smart Line',
  description: 'Motorised bioclimatic louvred pergolas for UAE villas, rooftops and restaurants. Adjustable aluminium blades, hidden drainage, sensors and LED. Free survey.',
  breadcrumbs: [...crumbsBase, { name: 'Bioclimatic pergola', href: '/pergolas/bioclimatic-louvered-pergola/' }],
  priority: 0.9,
  faqs: bioFaqs,
  body: '',
});
bioclimatic.body = servicePage({
  eyebrow: 'Pergolas · Bioclimatic',
  h1: 'Bioclimatic louvred pergolas for UAE homes',
  short: 'a bioclimatic pergola',
  lead: 'An aluminium roof of motorised blades that you tilt for shade, open for air and close against rain. Also called a louvered or louvre-roof pergola, it is the most flexible way to use a terrace through a Gulf year.',
  highlights: ['Motorised louvres', 'Hidden gutters & downpipes', 'Optional rain & wind sensors', 'Integrated LED'],
  image: 'svc-louvre', imageAlt: 'Bioclimatic louvred aluminium pergola over a terrace', art: 'louvre',
  formPreset: 'Bioclimatic / louvred pergola',
  faqs: bioFaqs,
  sections: [
    split({
      eyebrow: 'How it works', title: 'A roof that changes with the day',
      html: `<p>The roof is made of extruded aluminium blades that rotate together, driven by a concealed motor. At around 45 degrees they block direct midday sun while hot air escapes between them. Fully open, you get sky and breeze. Fully closed, the blades overlap and rain runs into a perimeter gutter, then down inside the posts.</p>
<p>That movement is what makes the system "bioclimatic": you manage sun, air and rain instead of living with one fixed setting. In the UAE that matters most in the shoulder seasons, when a covered but ventilated terrace is comfortable for many more hours of the day.</p>`,
      figure: picture('detail-louvre', 'Close view of aluminium louvre blades partly open', { art: 'louvre', sizes: '(min-width: 960px) 45vw, 100vw' }),
    }),
    `<section class="section"><div class="wrap two-col">
      <div class="reveal"><p class="eyebrow">Specification</p><h2>What goes into the system</h2><p>Every pergola is designed to your site. The table shows what you choose and what we confirm in writing with your quotation.</p></div>
      ${specTable([
        ['Structure', 'Extruded aluminium beams and posts, freestanding or fixed to the building'],
        ['Roof', 'Rotating aluminium louvre blades with overlapping closed position'],
        ['Drainage', 'Perimeter gutter with downpipes routed through the posts'],
        ['Operation', 'Motorised with remote control; app or home-automation control where the system supports it'],
        ['Sensors', 'Rain and wind sensors (optional)'],
        ['Lighting', 'Integrated LED in beams or blades (optional)'],
        ['Sides', 'Glass sliding walls, fixed glass or screens (optional)'],
        ['Finish', 'Polyester powder coat in RAL colours; textured and wood-effect finishes on request'],
        ['Spans & sizes', 'Confirmed per project from site measurements and structural checks'],
      ], 'Bioclimatic pergola specification overview')}
    </div></section>`,
    split({
      eyebrow: 'Where it works', title: 'Villa gardens, rooftops, pool decks and cafés', reverse: true,
      html: `<ul class="ticks">
<li><strong>Villa terraces</strong> attached to the house, extending the living room outdoors.</li>
<li><strong>Freestanding garden and pool pergolas</strong> with four posts, often with a lounge or dining set underneath.</li>
<li><strong>Rooftops and penthouses</strong>, where wind exposure and anchoring to the slab need careful detailing.</li>
<li><strong>Restaurants and cafés</strong> that want to keep outdoor covers open in more weather. Larger hospitality and retail jobs are delivered by our group company; see <a href="https://ecopergola.ae/services/commercial-pergola-dubai" rel="noopener">Eco Pergola\'s commercial pergola projects</a>.</li></ul>
<p>Before we quote, we check what the structure will fix to, where the water will go and what your community allows.</p>`,
      figure: picture('use-pool', 'Freestanding louvred pergola beside a villa pool', { art: 'louvre', sizes: '(min-width: 960px) 45vw, 100vw' }),
    }),
    `<section class="section tint"><div class="wrap two-col">
      <div class="reveal"><p class="eyebrow">UAE climate</p><h2>Choices that matter here</h2></div>
      <div class="prose reveal">
        <h3>Colour and heat</h3><p>Dark anthracite looks sharp but absorbs more heat than light greys and whites. If the pergola sits in full sun, we usually suggest a lighter roof finish or leaving blades partly open in summer.</p>
        <h3>Dust and gutters</h3><p>Sand settles on blades and in gutters. Easy access to gutters and outlets, and a fresh-water rinse every few weeks in dusty months, keep drainage working when the rain does come.</p>
        <h3>Wind</h3><p>Exposed rooftops and coastal plots need the structure, fixings and blade position in strong wind planned in advance. A wind sensor can move the roof to a safe position automatically. Our <a href="/guides/motorised-smart-pergola-dubai/">smart pergola guide</a> explains motors, sensors and app control.</p>
      </div>
    </div></section>`,
  ],
  related: [
    { href: '/pergolas/aluminium-pergola/', title: 'Fixed aluminium pergola', text: 'Permanent shade with no moving parts.' },
    { href: '/sliding-glass-walls/', title: 'Sliding glass walls', text: 'Close the sides of a pergola when you need to.' },
    { href: '/guides/bioclimatic-vs-fixed-vs-retractable/', title: 'Which pergola type?', text: 'A plain-English comparison.' },
  ],
});

// ---------------------------------------------------------------- Fixed aluminium
const fixedFaqs = [
  { q: 'Why aluminium instead of wood for a pergola in the UAE?', a: '<p>Aluminium does not rot, warp, split or attract termites, and powder coating protects it from UV and humidity. Timber pergolas look warm but need regular sealing in Gulf sun. If you like the look of wood, wood-effect powder coat finishes are available on aluminium.</p>' },
  { q: 'Will a slatted pergola give enough shade?', a: '<p>It depends on slat spacing, depth and orientation to the sun. Closer, deeper slats give more shade. We set the slat layout using the orientation of your terrace so shade falls where you sit at the times you use the space.</p>' },
  { q: 'What slat sizes and spacing do you use?', a: '<p>Pergola slats are usually aluminium box sections from about 50 to 150 mm deep, spaced to suit how much shade you want. A gap equal to the slat width gives roughly half shade at midday; closer or deeper slats, or slats angled to the sun path, give more. We confirm slat size, spacing and direction on the drawing before fabrication.</p>' },
  { q: 'Fixed pergola or bioclimatic pergola?', a: '<p>A fixed slatted pergola is simpler and costs less, with no motor to maintain. A bioclimatic pergola lets you open, close and angle the blades and keeps rain out when closed. Our <a href="/guides/bioclimatic-vs-fixed-vs-retractable/">comparison guide</a> explains which suits your terrace.</p>' },
  { q: 'Can a fixed pergola keep rain out?', a: '<p>A slatted roof does not. If you want rain cover, choose a solid aluminium roof panel with a fall to a gutter, a <a href="/pergolas/glass-roof-pergola/">glass roof</a>, or a <a href="/pergolas/bioclimatic-louvered-pergola/">bioclimatic louvred roof</a>.</p>' },
  { q: 'Can it be installed on a rooftop or over a car park?', a: '<p>Yes, with the right base and fixings. Rooftops need care around waterproofing and wind; car park pergolas need posts positioned for door opening and turning (see the <a href="/guides/car-parking-pergola-villa-dubai/">car parking pergola guide</a>). We check both at survey (see our <a href="/guides/rooftop-terrace-pergola-dubai/">rooftop and terrace pergola guide</a>). For multi-bay and commercial parking shades, see our group\'s <a href="https://ecopergola.ae/services/car-parking-pergola-dubai" rel="noopener">car parking pergola service</a>.</p>' },
];
const fixed = withSchema({
  path: 'pergolas/aluminium-pergola',
  serviceName: 'Aluminium pergola fabrication and installation',
  title: 'Aluminium Pergola Dubai | Fixed & Slatted | Eco Smart Line',
  description: 'Fixed and slatted aluminium pergolas in Dubai: slat sizes and spacing to suit your shade, solid-roof and wood-effect designs, built in our workshop.',
  breadcrumbs: [...crumbsBase, { name: 'Aluminium pergola', href: '/pergolas/aluminium-pergola/' }],
  priority: 0.9,
  faqs: fixedFaqs,
});
fixed.body = servicePage({
  eyebrow: 'Pergolas · Fixed aluminium',
  h1: 'Fixed aluminium pergolas, built to measure in Dubai',
  short: 'an aluminium pergola',
  lead: 'Slatted or solid-roof pergolas in powder-coated aluminium (aluminum). The quiet, low-maintenance way to shade a garden, pool deck, rooftop or parking space.',
  highlights: ['Slatted or solid roof', 'Wood-effect finishes', 'No moving parts', 'Garden, pool, roof, carport'],
  image: 'svc-fixed', imageAlt: 'Fixed aluminium slatted pergola shading a garden seating area', art: 'fixed',
  formPreset: 'Fixed aluminium pergola',
  faqs: fixedFaqs,
  sections: [
    split({
      eyebrow: 'Design', title: 'Simple structure, carefully proportioned',
      html: `<p>A fixed pergola is only beams, posts and roof, so proportion is everything. We size posts and beams for the span, align slats with the architecture of the house and hide fixings wherever possible, so the pergola reads as part of the building rather than an add-on.</p>
<p>Roof options range from open slats that cast a striped shade pattern, to closer louvre-style fins fixed at an angle, to solid insulated aluminium panels with a gutter when you need cover from rain.</p>`,
      figure: picture('detail-fixed', 'Aluminium pergola slats casting shade lines on a terrace', { art: 'fixed', sizes: '(min-width: 960px) 45vw, 100vw' }),
    }),
    `<section class="section"><div class="wrap two-col">
      <div class="reveal"><p class="eyebrow">Options</p><h2>Roof types compared</h2></div>
      ${specTable([
        ['Open slats', 'Filtered shade, maximum airflow, no rain cover'],
        ['Fixed angled fins', 'Denser shade aligned to the sun path, no rain cover'],
        ['Solid aluminium panels', 'Full shade and rain cover, with gutter and fall'],
        ['Polycarbonate or glass infill', 'Rain cover with daylight; see glass-roof pergolas'],
        ['Finish', 'Powder coat in RAL colours, textured or wood-effect'],
        ['Fixing', 'Freestanding, wall-mounted or fixed to slab, confirmed at survey'],
      ], 'Fixed aluminium pergola roof options')}
    </div></section>`,
    split({
      eyebrow: 'Uses', title: 'Where fixed pergolas make sense', reverse: true,
      html: `<ul class="ticks"><li><strong>Garden seating and BBQ areas</strong> that need shade more than rain cover.</li><li><strong>Pool decks</strong>, where a simple structure and fewer moving parts suit splash and chlorine.</li><li><strong>Car parking</strong> at villa entrances, sized around door opening and turning.</li><li><strong>Walkways and entrances</strong> that tie the garden to the house.</li></ul>`,
      figure: picture('use-garden', 'Garden pergola over outdoor dining', { art: 'fixed', sizes: '(min-width: 960px) 45vw, 100vw' }),
    }),
  ],
  related: [
    { href: '/pergolas/bioclimatic-louvered-pergola/', title: 'Bioclimatic pergola', text: 'Adjustable blades for sun, air and rain.' },
    { href: '/pergolas/glass-roof-pergola/', title: 'Glass-roof pergola', text: 'Rain cover with daylight.' },
    { href: '/guides/pergola-cost-dubai/', title: 'Pergola pricing guide', text: 'What drives the cost.' },
  ],
});

// ---------------------------------------------------------------- Glass roof
const glassFaqs = [
  { q: 'Does a glass roof make the terrace hot?', a: '<p>Clear glass in full sun can. That is why glass-roof pergolas in the UAE usually use tinted, solar-control or laminated glass with a coating, and are often combined with a shade layer or placed where the house shades them for part of the day. We recommend the glass based on orientation.</p>' },
  { q: 'What type of glass is used overhead?', a: '<p>Overhead glazing should be laminated safety glass, so that if a pane breaks the fragments stay bonded to the interlayer. The exact build-up, thickness and coating are confirmed for your spans.</p>' },
  { q: 'How do you keep a glass roof clean?', a: '<p>A fall of a few degrees helps rain carry dust away, and the roof can be rinsed from a ladder or with a long-handled squeegee. Ask about access when we survey, especially for high roofs.</p>' },
];
const glassRoof = withSchema({
  path: 'pergolas/glass-roof-pergola',
  serviceName: 'Glass-roof pergola and canopy installation',
  title: 'Glass Roof Pergola & Canopies Dubai | Eco Smart Line',
  description: 'Glass-roof pergolas and canopies in Dubai: laminated, solar-control glass on slim aluminium frames for terraces and entrances. Rain cover with daylight.',
  breadcrumbs: [...crumbsBase, { name: 'Glass-roof pergola', href: '/pergolas/glass-roof-pergola/' }],
  priority: 0.8,
  faqs: glassFaqs,
});
glassRoof.body = servicePage({
  eyebrow: 'Pergolas · Glass roof',
  h1: 'Glass-roof pergolas and canopies',
  short: 'a glass-roof pergola',
  lead: 'A glass roof for your terrace: a slim aluminium frame with laminated glass that gives cover from rain and dust while keeping the terrace bright and the view from inside the house open.',
  highlights: ['Laminated safety glass', 'Solar-control options', 'Integrated gutter', 'Canopies & entrances'],
  image: 'svc-glassroof', imageAlt: 'Aluminium pergola with a glass roof attached to a villa', art: 'glassRoof',
  formPreset: 'Glass-roof pergola or canopy',
  faqs: glassFaqs,
  sections: [
    split({
      eyebrow: 'Why glass', title: 'Cover without losing the light',
      html: `<p>Solid roofs darken the rooms behind them. A glass roof keeps daylight reaching the house, which matters for living rooms that open onto the terrace. It also turns a terrace into a sheltered space for winter rain, dust storms and evening dew.</p><p>Because glass transmits heat, we treat orientation seriously. North- and east-facing terraces suit a glass roof best; west- and south-facing ones usually need solar-control glass and often a shade layer beneath.</p>`,
      figure: picture('detail-glassroof', 'Glass roof panels on slim aluminium rafters', { art: 'glassRoof', sizes: '(min-width: 960px) 45vw, 100vw' }),
    }),
    `<section class="section"><div class="wrap two-col">
      <div class="reveal"><p class="eyebrow">Specification</p><h2>System overview</h2></div>
      ${specTable([
        ['Frame', 'Aluminium rafters and beam, wall-mounted or freestanding'],
        ['Glass', 'Laminated safety glass; tinted, solar-control or low-e options'],
        ['Fall & drainage', 'Roof fall to a front gutter with concealed downpipe'],
        ['Shade layer', 'Optional internal or external shade'],
        ['Sides', 'Open, or closed with sliding glass walls'],
        ['Finish', 'Powder coat in RAL colours'],
      ], 'Glass-roof pergola specification overview')}
    </div></section>`,
  ],
  related: [
    { href: '/glass-rooms/', title: 'Glass rooms', text: 'Close the sides as well as the roof.' },
    { href: '/sliding-glass-walls/', title: 'Sliding glass walls', text: 'Wide openings with slim frames.' },
    { href: '/guides/glass-room-uae-heat/', title: 'Glass and UAE heat', text: 'How to avoid a greenhouse.' },
  ],
});

// ---------------------------------------------------------------- Hub
const hubFaqs = [
  { q: 'Which pergola type is best for my home?', a: '<p>Choose a bioclimatic pergola if you want to control sun, air and rain; a fixed aluminium pergola for simple permanent shade; and a glass-roof pergola for rain cover that keeps light reaching the house. Our <a href="/guides/bioclimatic-vs-fixed-vs-retractable/">comparison guide</a> goes deeper.</p>' },
  { q: 'How long does a pergola project take?', a: '<p>Survey, design and approvals usually take longest. Once drawings are approved and any NOC is in hand, fabrication and installation are scheduled together; we give you a programme with the quotation.</p>' },
  { q: 'Do you install pergolas outside Dubai?', a: '<p>Yes, across the UAE. Share your location on WhatsApp and we will confirm survey timing.</p>' },
];
const hub = {
  path: 'pergolas',
  title: 'Aluminium & Bioclimatic Pergolas UAE | Eco Smart Line',
  description: 'Compare aluminium pergola systems for UAE homes: bioclimatic louvred, fixed slatted and glass-roof pergolas. Designed, fabricated and installed in Dubai.',
  breadcrumbs: crumbsBase,
  priority: 0.9,
  faqs: hubFaqs,
};
hub.schema = [schema.breadcrumbList(hub.breadcrumbs), schema.faqPage(hubFaqs), schema.service({ name: 'Aluminium pergola design and installation', description: hub.description, path: hub.path })];
hub.body = h`
<section class="page-hero page-hero--simple">
  <div class="wrap">
    <p class="eyebrow">Pergolas</p>
    <h1>Aluminium pergolas for UAE gardens, terraces and rooftops</h1>
    <p class="lead">Three systems, each suited to a different way of living outdoors. All are custom-built in aluminium in our Dubai workshop and installed by our own crew.</p>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="section-head reveal"><p class="eyebrow">Systems</p><h2>Choose your pergola system</h2></div>
    ${cards([
      { href: '/pergolas/bioclimatic-louvered-pergola/', kicker: 'Adjustable', title: 'Bioclimatic louvred pergola', text: 'Motorised blades for shade, ventilation and rain cover. Best all-round choice for villas.', figure: picture('svc-louvre', 'Bioclimatic louvred pergola', { art: 'louvre', sizes: '(min-width: 960px) 33vw, 100vw' }) },
      { href: '/pergolas/aluminium-pergola/', kicker: 'Fixed', title: 'Fixed aluminium pergola', text: 'Slatted or solid roof, no moving parts. Best value for permanent shade.', figure: picture('svc-fixed', 'Fixed aluminium pergola', { art: 'fixed', sizes: '(min-width: 960px) 33vw, 100vw' }) },
      { href: '/pergolas/glass-roof-pergola/', kicker: 'Glazed', title: 'Glass-roof pergola', text: 'Rain cover that keeps daylight reaching the house.', figure: picture('svc-glassroof', 'Glass-roof pergola', { art: 'glassRoof', sizes: '(min-width: 960px) 33vw, 100vw' }) },
    ], 'cards--systems')}
  </div>
</section>
<section class="section tint">
  <div class="wrap">
    <div class="section-head reveal"><p class="eyebrow">At a glance</p><h2>How the systems compare</h2></div>
    <div class="table-scroll reveal"><table class="compare">
      <thead><tr><th scope="col">&nbsp;</th><th scope="col">Bioclimatic</th><th scope="col">Fixed aluminium</th><th scope="col">Glass roof</th></tr></thead>
      <tbody>
        <tr><th scope="row">Shade</th><td>Adjustable</td><td>Fixed pattern or full</td><td>Depends on glass and shade layer</td></tr>
        <tr><th scope="row">Ventilation</th><td>Excellent when open</td><td>Good with slats</td><td>Limited overhead</td></tr>
        <tr><th scope="row">Rain cover</th><td>Yes, when closed</td><td>Only with solid roof</td><td>Yes</td></tr>
        <tr><th scope="row">Daylight to house</th><td>Adjustable</td><td>Reduced</td><td>Highest</td></tr>
        <tr><th scope="row">Moving parts</th><td>Motor and blades</td><td>None</td><td>None</td></tr>
        <tr><th scope="row">Relative cost</th><td>Highest</td><td>Lowest</td><td>Middle</td></tr>
      </tbody>
    </table></div>
  </div>
</section>
${processSection()}
${faqBlock(hubFaqs)}
${ctaBand()}`;

export default [hub, bioclimatic, fixed, glassRoof];
