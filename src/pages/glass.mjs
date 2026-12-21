import { picture } from '../lib/layout.mjs';
import { servicePage, split, specTable } from '../lib/templates.mjs';
import * as schema from '../lib/schema.mjs';

const build = (page) => {
  page.schema = [
    schema.service({ name: page.serviceName, description: page.description, path: page.path }),
    schema.breadcrumbList(page.breadcrumbs),
    schema.faqPage(page.faqs),
  ].filter(Boolean);
  return page;
};

// ---------------------------------------------------------------- Glass rooms
const roomFaqs = [
  { q: 'Will a glass room be too hot in summer?', a: '<p>It can be if the glass and ventilation are wrong. In the UAE we specify solar-control or low-e insulated glass, a solid or shaded roof where the sun is strongest, opening panels for cross-ventilation and, for year-round use, space for air conditioning. Our <a href="/guides/glass-room-uae-heat/">glass room heat guide</a> explains the choices, and the <a href="/guides/glass-room-cost-dubai/">glass room cost guide</a> shows how they affect price.</p>' },
  { q: 'Can a glass room be air-conditioned?', a: '<p>Yes. Plan it from the start: insulated glass, thermally broken frames where specified, sealed joints and a position for the indoor and outdoor AC units. Your AC contractor sizes the unit; we give them the glass and frame data.</p>' },
  { q: 'Do I need approval to enclose a terrace?', a: '<p>Enclosing a terrace changes the building and almost always needs community approval, and may need a permit from the licensing authority. We prepare drawings for the application. See the <a href="/guides/pergola-permit-noc-dubai/">approvals guide</a>.</p>' },
  { q: 'Is a glass room the same as a sunroom, winter garden or conservatory?', a: '<p>Broadly, yes. These names describe the same idea: a room with a glass or part-glass roof and glass walls, attached to the house or freestanding. In the UAE the design priority is the opposite of Europe: keeping heat out rather than in, so roof shading, solar-control glass and ventilation matter more than insulation for winter.</p>' },
  { q: 'Can the walls open fully?', a: '<p>Yes. Walls can be sliding or folding glass, so the room opens to the garden on cooler days. See <a href="/sliding-glass-walls/">sliding and folding glass walls</a>.</p>' },
];
const glassRooms = build({
  path: 'glass-rooms',
  serviceName: 'Glass room and glass enclosure installation',
  title: 'Glass Rooms Dubai | Glass Enclosures UAE | Eco Smart Line',
  description: 'Glass rooms and terrace enclosures in Dubai and across the UAE, with solar-control glass, sliding walls and roofs designed for Gulf heat. Free site survey.',
  breadcrumbs: [{ name: 'Home', href: '/' }, { name: 'Glass rooms', href: '/glass-rooms/' }],
  priority: 0.9,
  faqs: roomFaqs,
});
glassRooms.body = servicePage({
  eyebrow: 'Glass · Rooms & enclosures',
  h1: 'Glass rooms and enclosures for UAE villas',
  short: 'a glass room',
  quoteTopic: 'a glass room',
  lead: 'Turn a terrace, courtyard or rooftop into a bright glass room, sunroom or winter garden you can use in every season. Aluminium frames, the right glass for Gulf sun, and walls that slide open when the weather is kind.',
  highlights: ['Solar-control glass', 'Sliding or folding walls', 'Glass or solid roof', 'AC-ready detailing'],
  image: 'svc-glassroom', imageAlt: 'Aluminium and glass room enclosing a villa terrace', art: 'glassRoom',
  formPreset: 'Glass room / enclosure',
  faqs: roomFaqs,
  sections: [
    split({
      eyebrow: 'What it is', title: 'A room made of light, built for heat',
      html: `<p>A glass room combines a roof — glass, solid aluminium or a louvred pergola — with glass walls on one or more sides. Depending on the glass and ventilation, it can be a shaded winter garden, an extra living or dining room, or a sheltered space beside the pool.</p>
<p>The difference between a pleasant glass room and a greenhouse is in the specification: glass type, roof design, shading and how air moves. We start every design from orientation and how many months a year you want to use the room.</p>`,
      figure: picture('detail-glassroom', 'Interior of a glass room looking out to a garden', { art: 'glassRoom', sizes: '(min-width: 960px) 45vw, 100vw' }),
    }),
    `<section class="section"><div class="wrap two-col">
      <div class="reveal"><p class="eyebrow">Specification</p><h2>Building blocks</h2><p>Each option is chosen for your site and confirmed in the quotation.</p></div>
      ${specTable([
        ['Roof', 'Laminated glass, insulated aluminium panels or a bioclimatic louvred roof'],
        ['Walls', 'Fixed glass, sliding or folding glass panels'],
        ['Glass', 'Tempered or laminated; insulated units with solar-control or low-e coatings'],
        ['Frames', 'Powder-coated aluminium; slim-profile systems on request'],
        ['Ventilation', 'Opening walls, roof vents or louvres; AC provisions'],
        ['Shading', 'Internal or external blinds and screens (optional)'],
        ['Finish', 'Powder coat in RAL colours'],
      ], 'Glass room specification overview')}
    </div></section>`,
    split({
      eyebrow: 'Ideas', title: 'Popular ways clients use glass rooms', reverse: true,
      html: `<ul class="ticks"><li><strong>Garden room</strong> off the living area, opening fully in winter.</li><li><strong>Rooftop lounge</strong> protected from wind and dust.</li><li><strong>Pool house</strong> or shaded seating beside the pool.</li><li><strong>Restaurant terrace enclosure</strong> to keep covers through summer.</li></ul><p>Need glass inside the house too? Our group also fits <a href="https://ecopergola.ae/services/glass-partition-dubai" rel="noopener">glass partitions</a> and <a href="https://ecopergola.ae/services/glass-handrail-dubai" rel="noopener">frameless glass handrails</a> through Eco Pergola.</p>`,
      figure: picture('use-glassroom', 'Glass room beside a pool', { art: 'glassRoom', sizes: '(min-width: 960px) 45vw, 100vw' }),
    }),
  ],
  related: [
    { href: '/sliding-glass-walls/', title: 'Sliding glass walls', text: 'Open the room to the garden.' },
    { href: '/pergolas/bioclimatic-louvered-pergola/', title: 'Bioclimatic roof', text: 'A louvred roof over a glass room.' },
    { href: '/guides/glass-room-uae-heat/', title: 'Glass rooms in UAE heat', text: 'Glass, shade and AC explained.' },
  ],
});

// ---------------------------------------------------------------- Sliding walls
const slideFaqs = [
  { q: 'Sliding or folding: which should I choose?', a: '<p>Sliding panels keep the view widest when closed, because there are fewer frames, and they stack behind each other when open. Folding panels open almost the full width but stack as a group at one or both sides. If the view matters most, choose sliding; if a completely clear opening matters most, choose folding. Our <a href="/guides/sliding-vs-folding-glass-doors-uae/">sliding vs folding guide</a> goes into detail.</p>' },
  { q: 'How slim can the frames be?', a: '<p>Minimal sliding systems have very slim visible interlocks. Exact sightlines depend on the system, panel size and glass weight, and we confirm them with drawings before you order.</p>' },
  { q: 'Can sliding walls close the sides of a pergola?', a: '<p>Yes. Sliding glass is a common way to close one or more sides of a bioclimatic pergola or glass-roof pergola, creating a room that can open fully.</p>' },
  { q: 'Are the tracks flush with the floor?', a: '<p>Many systems allow a recessed bottom track for a level threshold, which needs planning with the floor finish and drainage. On existing floors, a low-profile surface track is often used.</p>' },
];
const sliding = build({
  path: 'sliding-glass-walls',
  serviceName: 'Sliding and folding glass wall installation',
  title: 'Sliding & Folding Glass Walls Dubai | Eco Smart Line',
  description: 'Slim-frame sliding and folding glass walls for Dubai villas, terraces and glass rooms. Wide openings, level thresholds and UAE-ready glass. Free survey & quote.',
  breadcrumbs: [{ name: 'Home', href: '/' }, { name: 'Sliding glass walls', href: '/sliding-glass-walls/' }],
  priority: 0.8,
  faqs: slideFaqs,
});
sliding.body = servicePage({
  eyebrow: 'Glass · Sliding & folding',
  h1: 'Sliding and folding glass walls',
  short: 'sliding glass walls',
  lead: 'Slim aluminium frames and large glass panels that open your living space to the terrace, or close the sides of a pergola or glass room.',
  highlights: ['Minimal sightlines', 'Level thresholds', 'Sliding or folding', 'Insulated glass'],
  image: 'svc-sliding', imageAlt: 'Minimal sliding glass walls open to a terrace', art: 'sliding',
  formPreset: 'Sliding or folding glass walls',
  faqs: slideFaqs,
  sections: [
    split({
      eyebrow: 'Inside out', title: 'Make the terrace part of the room',
      html: `<p>When the wall between living room and terrace can disappear, both spaces feel larger. Sliding walls park panels behind each other; folding walls stack them to the side. Either way, a well-detailed threshold and drainage are what make the opening feel seamless.</p>`,
      figure: picture('detail-sliding', 'Slim aluminium sliding door interlock detail', { art: 'sliding', sizes: '(min-width: 960px) 45vw, 100vw' }),
    }),
    `<section class="section"><div class="wrap two-col">
      <div class="reveal"><p class="eyebrow">Specification</p><h2>System overview</h2></div>
      ${specTable([
        ['Types', 'Minimal sliding, lift-and-slide, folding (bi-fold)'],
        ['Frames', 'Aluminium, powder-coated; thermally broken options'],
        ['Glass', 'Tempered or laminated, insulated units with solar-control options'],
        ['Thresholds', 'Recessed or low-profile tracks, with drainage'],
        ['Locks & hardware', 'Multi-point locking where the system allows'],
        ['Sizes', 'Panel sizes and weights confirmed by system and site'],
      ], 'Sliding glass wall specification overview')}
    </div></section>`,
  ],
  related: [
    { href: '/glass-rooms/', title: 'Glass rooms', text: 'A full enclosure with roof.' },
    { href: '/pergolas/bioclimatic-louvered-pergola/', title: 'Bioclimatic pergola', text: 'Pair it with sliding sides.' },
    { href: '/contact/', title: 'Book a survey', text: 'Measured on site, free of charge.' },
  ],
});

export default [glassRooms, sliding];
