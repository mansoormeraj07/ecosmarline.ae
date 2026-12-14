import { site } from '../site.config.mjs';
import { h, slugify } from '../lib/html.mjs';
import { ctaBand, faqBlock, icon } from '../lib/layout.mjs';
import { cards } from '../lib/templates.mjs';
import * as schema from '../lib/schema.mjs';

const PUBLISHED = '2026-12-07';
const base = [{ name: 'Home', href: '/' }, { name: 'Guides', href: '/guides/' }];

function article({ path, title, description, h1, kicker, intro, sections, faqs, related, readMins, published = PUBLISHED }) {
  const crumbs = [...base, { name: h1.length > 40 ? kicker : h1, href: `/${path}/` }];
  const toc = sections.map((s) => ({ id: slugify(s.h), h: s.h }));
  return {
    path,
    title,
    description,
    ogType: 'article',
    breadcrumbs: crumbs,
    priority: 0.7,
    faqs,
    schema: [schema.article({ headline: h1, description, path, datePublished: published }), schema.breadcrumbList(crumbs), schema.faqPage(faqs)].filter(Boolean),
    body: h`
<article>
  <header class="page-hero page-hero--simple">
    <div class="wrap narrow">
      <p class="eyebrow">Guide · ${kicker}</p>
      <h1>${h1}</h1>
      <p class="lead">${intro}</p>
      <p class="meta">Updated <time datetime="${published}">${new Date(published + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</time> · ${readMins} min read · By the ${site.name} team</p>
    </div>
  </header>
  <div class="section article-body">
    <div class="wrap article-grid">
      <aside class="toc" aria-label="On this page"><p class="toc-title">On this page</p><ol>${toc.map((t) => `<li><a href="#${t.id}">${t.h}</a></li>`)}</ol></aside>
      <div class="prose">
        ${sections.map((s) => `<h2 id="${slugify(s.h)}">${s.h}</h2>${s.html}`)}
        <div class="inline-cta"><p><strong>Want advice for your own space?</strong> Send photos and rough sizes and we will tell you which option fits and what it involves.</p><p><a class="btn btn--small" href="/contact/#quote">Request a quote</a> <a class="btn btn--ghost btn--small" href="${site.whatsapp}" target="_blank" rel="noopener" data-track="whatsapp_click">${icon.wa} WhatsApp</a></p></div>
      </div>
    </div>
  </div>
</article>
${faqBlock(faqs)}
${related && h`<section class="section related"><div class="wrap"><div class="section-head reveal"><p class="eyebrow">Read next</p><h2>Related</h2></div>${cards(related, 'cards--text')}</div></section>`}
${ctaBand()}`,
  };
}

const cost = article({
  path: 'guides/pergola-cost-dubai',
  kicker: 'Pricing',
  title: 'Pergola Price in Dubai: Cost Guide | Eco Smart Line',
  description: 'What drives pergola prices in Dubai: system type, size and span, roof, motor and sensors, finish, site access and approvals. How to get an accurate quote.',
  h1: 'What decides the price of a pergola in Dubai',
  intro: 'Two pergolas of the same size can differ a lot in price. Here is what actually moves the number, so you can compare quotations fairly and spend where it matters.',
  readMins: 6,
  sections: [
    { h: 'The system type', html: '<p>The biggest single factor is the type of pergola. A <a href="/pergolas/aluminium-pergola/">fixed aluminium pergola</a> has no moving parts and is the most economical. A <a href="/pergolas/glass-roof-pergola/">glass-roof pergola</a> adds glass, glazing seals and drainage. A <a href="/pergolas/bioclimatic-louvered-pergola/">bioclimatic louvred pergola</a> adds rotating blades, a motor, controls and integrated gutters, and usually costs the most per square metre.</p>' },
    { h: 'Size, span and structure', html: '<p>Price is often discussed per square metre, but spans matter as much as area. A long span without intermediate posts needs deeper beams, which costs more than the same area with an extra post. Freestanding pergolas need four or more posts and foundations; wall-mounted pergolas need a wall that can take the load.</p><p>Ask any supplier to state post positions and beam sizes on the drawing. It is the easiest way to see whether two quotations describe the same structure.</p>' },
    { h: 'Roof options and extras', html: '<ul><li><strong>Motor and controls:</strong> remote, app or home-automation integration.</li><li><strong>Sensors:</strong> rain and wind sensors that close or park the roof.</li><li><strong>Lighting:</strong> LED strips in beams or blades, dimmable options.</li><li><strong>Sides:</strong> sliding glass walls, fixed glass or screens.</li><li><strong>Heaters and fans:</strong> need power routes planned at design stage.</li></ul><p>Extras added after installation cost more than extras planned in, because cables and fixings have to be retrofitted.</p>' },
    { h: 'Finish and colour', html: '<p>Standard RAL powder coat colours are the baseline. Textured, metallic and wood-effect finishes cost more and can affect lead time. Lighter colours stay cooler in direct sun, which is worth considering in the UAE.</p>' },
    { h: 'Site conditions', html: '<p>Rooftops, upper floors and tight access add labour and sometimes lifting equipment. Fixing to waterproofed slabs needs care to protect the membrane. Uneven ground, existing tiles or a pool edge can change the foundation approach. These are the items a free site survey is for.</p>' },
    { h: 'Approvals and drawings', html: '<p>Many communities require a no-objection certificate with drawings before work starts, and some fees apply. Read our <a href="/guides/pergola-permit-noc-dubai/">approvals guide</a> for the process. Ask whether drawings for the NOC are included in a quotation.</p><p>For worked examples and typical price ranges by pergola type, see the <a href="https://ecopergola.ae/guides/pergola-cost-dubai" rel="noopener">Dubai pergola cost guide on Eco Pergola</a>.</p>' },
    { h: 'How to compare quotations', html: '<ol><li>Same system type and roof (louvres, slats, glass or panels)?</li><li>Same size, post positions and beam sizes?</li><li>Motor, sensors, lighting and sides itemised?</li><li>Finish and colour stated?</li><li>Drainage route described?</li><li>Warranty terms in writing, for structure, finish and motor separately?</li><li>NOC drawings, delivery, installation and handover included?</li></ol><p>A lower price often means a lighter structure, fewer posts specified later, or extras left out.</p>' },
  ],
  faqs: [
    { q: 'Can you give a price without visiting?', a: '<p>We can give an indicative range from photos and rough dimensions sent on WhatsApp. A fixed price follows a free site survey, because fixings, drainage and access affect cost.</p>' },
    { q: 'Is the site survey really free?', a: '<p>Yes. Surveys in Dubai are free and without obligation. For other Emirates we confirm timing when you share your location.</p>' },
  ],
  related: [
    { href: '/guides/bioclimatic-vs-fixed-vs-retractable/', kicker: 'Guide', title: 'Bioclimatic vs fixed vs retractable', more: 'Read' },
    { href: '/pergolas/', kicker: 'Systems', title: 'Compare pergola systems', more: 'View' },
    { href: '/contact/', kicker: 'Quote', title: 'Book a free site survey', more: 'Contact' },
  ],
});

const noc = article({
  path: 'guides/pergola-permit-noc-dubai',
  kicker: 'Approvals',
  title: 'Pergola NOC & Permits in Dubai | Eco Smart Line',
  description: 'Do you need a NOC or permit for a pergola or glass room in Dubai? How community approvals work, what drawings are asked for, and how to avoid delays.',
  h1: 'Pergola and glass room approvals in Dubai, explained',
  intro: 'Most outdoor structures in Dubai communities need approval before work starts. The exact route depends on where you live, so this guide explains the usual steps and what to check for your own community.',
  readMins: 7,
  sections: [
    { h: 'Why approval is needed', html: '<p>Pergolas, shade structures and especially glass enclosures change how a property looks and, in the case of enclosures, its built-up area. Master developers and owners associations control the look of their communities through design guidelines, and licensing authorities control what is built. Building without approval can lead to fines, an instruction to remove the structure, or problems when you sell.</p>' },
    { h: 'Who approves what', html: '<p>There are usually two layers:</p><ul><li><strong>Community approval (NOC):</strong> from the master developer or community management of your area. They check the design against the community guidelines: height, setbacks from boundaries, colours, materials and visibility from the street.</li><li><strong>Authority permit:</strong> depending on the size and type of work, and on which authority licenses your area, a building permit or modification permit may be needed. In most of Dubai this is Dubai Municipality; some free zones and master communities fall under other authorities such as Trakhees or the Dubai Development Authority.</li></ul><p>Rules differ between communities and change over time, so always check the current requirements with your community management before ordering.</p>' },
    { h: 'What is usually submitted', html: '<ul><li>Owner details and a copy of the title deed or tenancy approval from the landlord.</li><li>Site plan showing the position of the structure and distances to boundaries.</li><li>Plan, elevations and sections with dimensions and heights.</li><li>Material and colour specification.</li><li>For larger works, structural details or calculations, and contractor details.</li></ul><p>We prepare the plan, elevation and specification drawings for our clients’ applications as part of the design stage.</p>' },
    { h: 'Common reasons for delays', html: '<ul><li>Structure higher than the community allows, or too close to a boundary.</li><li>Colour not on the community’s approved list.</li><li>Missing landlord consent for tenants.</li><li>Enclosures that count as an extension and need a fuller permit.</li><li>Incomplete drawings, so the application is returned.</li></ul>' },
    { h: 'Tenants and landlords', html: '<p>If you rent, you need written consent from the landlord before applying, and the landlord may need to apply in their own name. Agree in writing what happens to the structure at the end of the lease.</p>' },
    { h: 'How we help', html: '<p>At the survey we ask which community you are in and check the obvious constraints. We then design within them where possible and provide the drawings your application needs. Fabrication starts once you confirm approval is in place.</p><p>Our group keeps <a href="https://ecopergola.ae/guides/pergola-approval-dubai-communities" rel="noopener">notes on pergola approvals in specific Dubai communities</a> on the Eco Pergola site.</p>' },
  ],
  faqs: [
    { q: 'How long does a pergola NOC take?', a: '<p>It varies by community and by how complete the application is. Allow time for it in your plans and submit complete drawings the first time.</p>' },
    { q: 'Does a freestanding garden pergola need approval?', a: '<p>In most managed communities, yes. Check with your community management even for small structures; some publish a list of works that need only notification.</p>' },
  ],
  related: [
    { href: '/guides/pergola-cost-dubai/', kicker: 'Guide', title: 'What decides pergola prices', more: 'Read' },
    { href: '/glass-rooms/', kicker: 'System', title: 'Glass rooms and enclosures', more: 'View' },
    { href: '/contact/', kicker: 'Quote', title: 'Book a free site survey', more: 'Contact' },
  ],
});

const compare = article({
  path: 'guides/bioclimatic-vs-fixed-vs-retractable',
  kicker: 'Comparison',
  title: 'Bioclimatic vs Fixed vs Retractable Pergola | Eco Smart Line',
  description: 'A plain-English comparison of bioclimatic louvred, fixed aluminium and retractable fabric pergolas for UAE heat, dust, wind and winter rain.',
  h1: 'Bioclimatic, fixed or retractable: which pergola suits a UAE home?',
  intro: 'Each type solves a different problem. This comparison looks at how they deal with sun, heat, dust, wind and rain, so you can pick the one that fits how you will use the space.',
  readMins: 6,
  sections: [
    { h: 'The three types in one line each', html: '<ul><li><strong>Bioclimatic (louvred):</strong> an aluminium roof of rotating blades; adjustable shade, ventilation and rain cover.</li><li><strong>Fixed aluminium:</strong> slats, fins or solid panels that do not move; permanent shade, simplest to own.</li><li><strong>Retractable:</strong> a fabric or membrane roof that extends and retracts on rails; full sky when open, shade when closed.</li></ul>' },
    { h: 'Heat and ventilation', html: '<p>In UAE summer, trapped hot air under a roof is as much of a problem as direct sun. Louvres can be angled to block sun while letting hot air rise out, which is the bioclimatic system’s main advantage. Open slatted fixed pergolas also ventilate well, but shade only in a fixed pattern. A closed fabric roof shades well but can hold heat beneath it unless the sides are open.</p>' },
    { h: 'Rain', html: '<p>A closed louvred roof directs rain into gutters. Solid-panel fixed pergolas and glass roofs also keep rain out. Slatted roofs do not. Fabric roofs shed light rain if tensioned and sloped, but most should be retracted in strong wind and heavy rain.</p>' },
    { h: 'Dust, sand and maintenance', html: '<p>Aluminium blades and frames rinse clean with fresh water. Moving systems need gutters and outlets kept clear and an annual check of motor and seals. Fabric roofs need cleaning to avoid staining and eventually replacing, as UV breaks down textiles over the years.</p>' },
    { h: 'Wind', html: '<p>Fixed aluminium structures, properly anchored, need no action in wind. Louvred roofs are typically parked in a safe position in strong wind, which a wind sensor can do automatically. Fabric roofs are usually retracted in strong wind.</p>' },
    { h: 'Which to choose', html: '<ul><li>Choose <a href="/pergolas/bioclimatic-louvered-pergola/">bioclimatic</a> if you want one space that works in sun, shade and rain, and you value control.</li><li>Choose <a href="/pergolas/aluminium-pergola/">fixed aluminium</a> for permanent shade with the lowest upkeep and cost.</li><li>Consider retractable if you want completely open sky for much of the year and accept fabric care. Ask us whether a retractable system suits your site.</li></ul>' },
  ],
  faqs: [
    { q: 'Which type lasts longest?', a: '<p>Fixed aluminium has the fewest parts to wear. Bioclimatic systems last well with basic care, though motors and seals are serviceable items. Fabric covers have the shortest life of the three.</p>' },
  ],
  related: [
    { href: '/pergolas/', kicker: 'Systems', title: 'Compare our pergola systems', more: 'View' },
    { href: '/guides/pergola-maintenance-uae/', kicker: 'Guide', title: 'Pergola maintenance in the UAE', more: 'Read' },
    { href: '/guides/pergola-cost-dubai/', kicker: 'Guide', title: 'What decides pergola prices', more: 'Read' },
  ],
});

const glassHeat = article({
  path: 'guides/glass-room-uae-heat',
  kicker: 'Glass rooms',
  title: 'Glass Rooms in UAE Heat: Glass, Shade & AC | Eco Smart Line',
  description: 'How to plan a glass room that stays comfortable in UAE summer: orientation, solar-control and low-e glass, roof, shading, ventilation and air conditioning.',
  h1: 'How to plan a glass room that works in UAE summer',
  intro: 'A glass room can be the best room in the house for eight months and unusable for four, or comfortable all year. The difference is in decisions made before anything is ordered.',
  readMins: 6,
  sections: [
    { h: 'Start with orientation', html: '<p>Where the sun hits matters more than anything else. West-facing glass takes the hottest afternoon sun; south-facing roofs take sun most of the day. North-facing rooms are the easiest to keep comfortable. We draw the sun path for your terrace at the design stage.</p>' },
    { h: 'Choose the right glass', html: '<ul><li><strong>Solar-control glass</strong> reduces the solar heat that passes through while keeping good daylight.</li><li><strong>Low-e coatings</strong> reduce radiant heat transfer; in insulated units they help an air-conditioned room hold its temperature.</li><li><strong>Insulated glass units</strong> (two panes with a cavity) cut heat transfer compared with single glazing.</li><li><strong>Laminated glass</strong> is used overhead for safety and also blocks most UV, protecting furniture from fading.</li></ul><p>Glass performance figures vary by product. We give you the data sheet for the glass proposed so your AC contractor can size the unit.</p>' },
    { h: 'Decide the roof', html: '<p>A fully glazed roof gives the most light and the most heat. In the UAE, many clients choose a solid insulated roof or a <a href="/pergolas/bioclimatic-louvered-pergola/">louvred roof</a> over glass walls, or a glass roof with a shade layer. The roof is where most summer heat gain comes from.</p>' },
    { h: 'Plan ventilation and AC', html: '<p>Opening walls and roof vents make the room pleasant from October to April. For summer use, plan an AC unit from the start: a position for the indoor unit, a route for pipes and drainage, and an outdoor unit location your community allows.</p>' },
    { h: 'Add shading where it counts', html: '<p>External shading stops heat before it reaches the glass and is more effective than internal blinds. Even a deep overhang or a pergola beyond the glass room changes summer comfort.</p>' },
  ],
  faqs: [
    { q: 'Can I use a glass room in August?', a: '<p>With solar-control insulated glass, a shaded or insulated roof and properly sized air conditioning, yes. Without those, expect to use it mainly in the cooler months.</p>' },
  ],
  related: [
    { href: '/glass-rooms/', kicker: 'System', title: 'Glass rooms and enclosures', more: 'View' },
    { href: '/sliding-glass-walls/', kicker: 'System', title: 'Sliding and folding glass walls', more: 'View' },
    { href: '/guides/pergola-permit-noc-dubai/', kicker: 'Guide', title: 'Approvals and NOCs', more: 'Read' },
  ],
});

const maintenance = article({
  path: 'guides/pergola-maintenance-uae',
  kicker: 'Care',
  title: 'Pergola Maintenance in the UAE | Eco Smart Line',
  description: 'Simple care routines for aluminium pergolas and glass rooms in the UAE: cleaning blades and gutters, protecting powder coat, checking seals and motors.',
  h1: 'Looking after an aluminium pergola in the UAE',
  intro: 'Aluminium and glass need little maintenance, but UAE dust, humidity and salt air reward a simple routine. Here is what to do and how often.',
  readMins: 4,
  sections: [
    { h: 'Every few weeks in dusty months', html: '<ul><li>Rinse blades, beams and glass with fresh water to remove sand before it bonds with dew.</li><li>Check gutters and downpipe outlets are clear, especially before the winter rains.</li><li>On louvred roofs, open the blades fully when rinsing so water reaches the gutters.</li></ul>' },
    { h: 'Cleaning the finish', html: '<p>Use mild, pH-neutral soap and a soft cloth or sponge. Avoid abrasive pads, solvents and pressure washers held close to seals. Near the coast, regular fresh-water rinsing removes salt that can mark the finish over time.</p>' },
    { h: 'Motors, sensors and lighting', html: '<p>Run the roof through its full movement every few weeks, even in seasons you do not use it. Keep rain and wind sensors clean so they read correctly. If the roof makes new noises or stops part-way, stop using it and call us. A detailed checklist is in the <a href="https://ecopergola.ae/guides/motorized-pergola-maintenance-dubai" rel="noopener">motorised pergola maintenance guide</a> from Eco Pergola.</p>' },
    { h: 'Once a year', html: '<ul><li>Professional check of seals, fixings and drainage.</li><li>Motor and control check on bioclimatic systems.</li><li>Inspection of glass seals and sliding tracks on glass rooms; clean and lightly lubricate tracks as recommended by the system maker.</li></ul><p>We offer care visits for structures we install. Ask us on <a href="' + site.whatsapp + '" target="_blank" rel="noopener">WhatsApp</a>.</p>' },
  ],
  faqs: [
    { q: 'Can I pressure-wash my pergola?', a: '<p>Use low pressure and keep the nozzle away from seals, motors and electrical parts. A hose and soft brush is usually enough.</p>' },
  ],
  related: [
    { href: '/guides/bioclimatic-vs-fixed-vs-retractable/', kicker: 'Guide', title: 'Which pergola type?', more: 'Read' },
    { href: '/pergolas/bioclimatic-louvered-pergola/', kicker: 'System', title: 'Bioclimatic pergolas', more: 'View' },
    { href: '/contact/', kicker: 'Service', title: 'Ask about a care visit', more: 'Contact' },
  ],
});

const rooftop = article({
  path: 'guides/rooftop-terrace-pergola-dubai',
  published: '2026-12-14',
  kicker: 'Rooftops',
  title: 'Rooftop & Terrace Pergolas in Dubai | Eco Smart Line',
  description: 'Planning a pergola on a Dubai rooftop, penthouse terrace or balcony: wind loads, fixing without damaging waterproofing, drainage, heat and approvals.',
  h1: 'Pergolas for rooftops and terraces in Dubai',
  intro: 'A rooftop or terrace can become the best room in the house once it has shade. It also brings questions a garden pergola does not: wind, fixings, waterproofing and building rules. Here is what to plan for.',
  readMins: 5,
  sections: [
    { h: 'Wind is the main design load', html: '<p>Higher up, wind is stronger and gustier than at ground level, and Dubai gets strong shamal winds. A rooftop pergola needs posts, beams and fixings sized for its height and exposure, not copied from a garden design. On a <a href="/pergolas/bioclimatic-louvered-pergola/">bioclimatic louvred pergola</a>, a wind sensor that opens the blades in high wind reduces the load on the structure.</p>' },
    { h: 'Fixing without damaging the waterproofing', html: '<p>Most roofs and terraces have a waterproof membrane under the tiles. Every fixing through it is a possible leak. Options include fixing to structural walls or parapets, using weighted or plinth bases where the slab allows, or core fixings that are sealed and flashed properly. The survey decides which fits your slab.</p>' },
    { h: 'Drainage and rain', html: '<p>Winter rain in Dubai is short but heavy. A solid or <a href="/pergolas/glass-roof-pergola/">glass roof</a> and a louvred roof both collect water, so plan where the downpipes go and connect them to existing roof drains. Water should never be dumped onto a membrane or a neighbour\'s terrace.</p>' },
    { h: 'Heat on a rooftop', html: '<p>Rooftops get sun all day and reflected heat from the floor. Shade with ventilation works better than a closed box: louvres that open let hot air escape. Light-coloured powder coat, fans and misting can help. If you want to enclose the space, read <a href="/guides/glass-room-uae-heat/">how glass rooms cope with UAE heat</a> first.</p>' },
    { h: 'Building and community approvals', html: '<p>In towers and many villa communities, structures on roofs and terraces need written approval from the building management, owners association or master developer before work starts. Height and visibility from the street are common conditions. Our <a href="/guides/pergola-permit-noc-dubai/">NOC guide</a> explains the usual steps.</p>' },
    { h: 'Access and installation', html: '<p>Material has to reach the roof by lift, stairs or crane. Aluminium systems are made in sections in our workshop so they fit lifts and stairwells and go up quickly on site. Tell us about access early so the quotation includes it.</p><p>Eco Smart Line is part of the <a href="https://ecopergola.ae/" rel="noopener">Eco Pergola</a> group, which builds rooftop and terrace pergolas across the UAE.</p>' },
  ],
  faqs: [
    { q: 'Can a pergola go on an apartment terrace?', a: '<p>Often yes, with written approval from the building management or owners association. We design light, sectional structures that fit lifts and protect the waterproofing.</p>' },
    { q: 'Which pergola is best for a windy rooftop?', a: '<p>An aluminium louvred pergola with a wind sensor is a strong choice, because the blades open in high wind. Fixed slatted aluminium is also suitable when sized for the exposure.</p>' },
  ],
  related: [
    { href: '/pergolas/bioclimatic-louvered-pergola/', kicker: 'System', title: 'Bioclimatic pergolas', more: 'View' },
    { href: '/guides/pergola-cost-dubai/', kicker: 'Guide', title: 'What decides the price', more: 'Read' },
    { href: '/contact/', kicker: 'Survey', title: 'Book a free rooftop survey', more: 'Contact' },
  ],
});

const guides = [cost, noc, compare, glassHeat, maintenance, rooftop];

const hub = {
  path: 'guides',
  title: 'Pergola & Glass Room Buying Guides UAE | Eco Smart Line',
  description: 'Practical guides for UAE homeowners: pergola prices, NOC approvals, choosing a pergola type, rooftop pergolas, glass rooms in heat and care.',
  breadcrumbs: base,
  priority: 0.6,
  schema: [schema.breadcrumbList(base)],
  body: h`
<section class="page-hero page-hero--simple"><div class="wrap">
  <p class="eyebrow">Guides</p>
  <h1>Buying guides for pergolas and glass rooms</h1>
  <p class="lead">Straight answers to the questions we hear most at site surveys, written for UAE homes and weather.</p>
</div></section>
<section class="section"><div class="wrap">
  <div class="section-head reveal"><p class="eyebrow">All guides</p><h2>Pergola and glass room guides for UAE homes</h2></div>
  ${cards(guides.map((g) => ({ href: `/${g.path}/`, kicker: g.body.match(/Guide · ([^<]+)/)?.[1] || 'Guide', title: g.title.split(' | ')[0], text: g.description, more: 'Read guide' })), 'cards--text')}
</div></section>
${ctaBand()}`,
};

export default [hub, ...guides];
