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

const smart = article({
  path: 'guides/motorised-smart-pergola-dubai',
  published: '2026-12-16',
  kicker: 'Smart pergolas',
  title: 'Motorised & Smart Pergolas in Dubai | Eco Smart Line',
  description: 'How motorised smart pergolas work in Dubai: louvre motors, remote and app control, rain and wind sensors, LED, home automation, power and maintenance.',
  h1: 'Motorised and smart pergolas: what to know before you buy',
  intro: 'A smart pergola is a louvered aluminium pergola whose roof moves by motor and can react to rain, wind and your phone. Here is what the technology does, what it needs on site, and where it is worth the money in the UAE.',
  readMins: 6,
  sections: [
    { h: 'What makes a pergola "smart"', html: '<p>The base is a <a href="/pergolas/bioclimatic-louvered-pergola/">bioclimatic louvered pergola</a>: aluminium blades that rotate to shade, ventilate or close against rain. A motor turns the blades, a control unit takes commands, and optional sensors let the roof act on its own. Add LED lighting, side screens or glass walls and the same controls can run those too.</p><p>A fixed pergola has none of this. If all you need is permanent shade, a <a href="/pergolas/aluminium-pergola/">fixed aluminium pergola</a> is simpler and cheaper.</p>' },
    { h: 'Ways to control it', html: '<ul><li><strong>Remote control:</strong> the standard option, with preset blade angles.</li><li><strong>Wall switch:</strong> useful for restaurants and shared spaces.</li><li><strong>App control:</strong> through a gateway on your home Wi-Fi, where the motor system supports it.</li><li><strong>Home automation:</strong> some systems connect to smart-home platforms, so the roof, lights and screens can be part of a scene.</li></ul><p>Which options are available depends on the motor and control system. We confirm this in writing in the quotation rather than promising every feature for every system.</p>' },
    { h: 'Rain and wind sensors', html: '<p>A rain sensor closes the blades at the first drops, so cushions stay dry when you are not home. A wind sensor moves the blades to a safe position in strong gusts, which matters on <a href="/guides/rooftop-terrace-pergola-dubai/">rooftops and exposed terraces</a> during shamal winds. Sensors need a clear position on the frame, away from walls that block rain or wind.</p>' },
    { h: 'Power and cabling', html: '<p>The motor, LED drivers and any heaters or fans need a power supply near the pergola, normally run by your electrician to a point we specify. Cables are hidden inside the posts and beams, which is why lighting and extras should be decided at design stage. Retrofitting later is possible but costs more and is harder to hide.</p>' },
    { h: 'Is motorised worth it in the UAE?', html: '<p>For a terrace you use from October to May, yes for most villas: you change from open sky in the evening to full shade at noon with one button, and the roof closes itself for the few heavy rain days. In midsummer, the ability to tilt blades for shade while hot air escapes keeps the space usable for longer at the start and end of the day. Our <a href="/guides/bioclimatic-vs-fixed-vs-retractable/">pergola comparison</a> sets out the trade-offs.</p>' },
    { h: 'Looking after the motor and sensors', html: '<p>Dust is the main enemy. Rinse blades and gutters with fresh water in dusty months, keep sensors clean so they read correctly, and run the roof through its full range every few weeks so seals and linkages do not stiffen. An annual service check is sensible. See the <a href="/guides/pergola-maintenance-uae/">maintenance guide</a>.</p>' },
  ],
  faqs: [
    { q: 'What happens to a motorised pergola in a power cut?', a: '<p>The blades stay where they were. Once power returns, the roof works normally. Ask about manual override options for your chosen system at quotation stage.</p>' },
    { q: 'Can I control my pergola from my phone?', a: '<p>Yes, where the chosen motor system offers an app or smart-home gateway. We confirm the control options for your system before you order.</p>' },
    { q: 'Can a smart pergola close automatically when it rains?', a: '<p>Yes, with an optional rain sensor. A wind sensor can also move the blades to a safe position in strong wind.</p>' },
  ],
  related: [
    { href: '/pergolas/bioclimatic-louvered-pergola/', kicker: 'System', title: 'Bioclimatic louvered pergolas', more: 'View' },
    { href: '/guides/pergola-lighting-cooling-uae/', kicker: 'Guide', title: 'Pergola lighting, fans and misting', more: 'Read' },
    { href: '/contact/', kicker: 'Survey', title: 'Book a free site survey', more: 'Contact' },
  ],
});

const comfort = article({
  path: 'guides/pergola-lighting-cooling-uae',
  published: '2026-12-16',
  kicker: 'Lighting & cooling',
  title: 'Pergola Lighting, Fans & Misting in the UAE | Eco Smart Line',
  description: 'How to light and cool a pergola in the UAE: integrated LED, dimming, ceiling fans, misting systems, heaters for winter and how to plan cables at design stage.',
  h1: 'Lighting and cooling a pergola in the UAE',
  intro: 'Most pergolas in the UAE are used in the evening and in the cooler months. Good lighting and some help with heat decide how many hours a year you actually sit outside. Here is how to plan both.',
  readMins: 5,
  sections: [
    { h: 'Integrated LED lighting', html: '<p>LED strips can sit in a channel inside the beams or along the blades of a <a href="/pergolas/bioclimatic-louvered-pergola/">louvered pergola</a>, giving even, glare-free light with no visible fittings. Warm white suits dining and lounging; dimming lets you set the mood. Colour-changing LED is available but most villa owners end up using warm white.</p><p>On a <a href="/pergolas/aluminium-pergola/">fixed aluminium pergola</a>, light can run along the beams or as downlights in a solid roof panel.</p>' },
    { h: 'Ceiling fans', html: '<p>Moving air makes a shaded terrace feel several degrees cooler. Outdoor-rated fans can be fixed to a solid roof section or a beam designed to take them. On a louvered roof, the fan position is planned so it does not clash with the moving blades.</p>' },
    { h: 'Misting systems', html: '<p>Misting cools by evaporation and works best when the air is dry. On humid coastal evenings the effect is weaker and surfaces can get damp, so position nozzles at the edge of the seating area rather than over it, and use a filtered supply to limit scale on the nozzles and the powder coat.</p>' },
    { h: 'Heaters for winter evenings', html: '<p>From December to February, evenings can be cool enough for a heater. Electric infrared heaters fixed to the structure keep the floor free. They need their own power supply and safe distances from the roof and any fabric screens.</p>' },
    { h: 'Plan cables before production', html: '<p>Lighting, fans, heaters and motors all need power. When we know what you want at design stage, cables run hidden inside the posts and beams. Added later, they often end up in surface conduits. Ask your electrician to bring a supply to a point near the pergola before installation day. For the motor and sensor side, see our <a href="/guides/motorised-smart-pergola-dubai/">smart pergola guide</a>.</p>' },
    { h: 'Shade first, then cooling', html: '<p>No fan or mister can make up for a roof in the wrong place. Orientation, blade angle, roof colour and side screens do most of the work; cooling equipment adds comfort on top. If you want an enclosed, air-conditioned space instead, read <a href="/guides/glass-room-uae-heat/">how glass rooms cope with UAE heat</a>.</p>' },
  ],
  faqs: [
    { q: 'Can lights be added to an existing pergola?', a: '<p>Usually yes, but cables may need surface channels. If you are still planning your pergola, decide on lighting now so wiring is hidden inside the frame.</p>' },
    { q: 'Do misting systems damage aluminium pergolas?', a: '<p>Powder-coated aluminium does not rust, but hard water can leave scale marks. A filtered supply and positioning nozzles away from the roof limit this.</p>' },
  ],
  related: [
    { href: '/guides/motorised-smart-pergola-dubai/', kicker: 'Guide', title: 'Motorised and smart pergolas', more: 'Read' },
    { href: '/guides/pergola-cost-dubai/', kicker: 'Guide', title: 'What decides the price', more: 'Read' },
    { href: '/contact/', kicker: 'Quote', title: 'Request a quote', more: 'Contact' },
  ],
});

const glassWalls = article({
  path: 'guides/sliding-vs-folding-glass-doors-uae',
  published: '2026-12-17',
  kicker: 'Glass walls',
  title: 'Sliding vs Folding Glass Doors in the UAE | Eco Smart Line',
  description: 'Sliding or folding glass doors for a UAE villa, terrace or pergola: views, opening width, heat and dust, thresholds, cleaning and how to choose.',
  h1: 'Sliding or folding glass doors: which suits a UAE home?',
  intro: 'Both open a room to the garden or terrace. They behave differently in sun, sand and everyday use. Here is how to choose between them.',
  readMins: 5,
  sections: [
    { h: 'How each system works', html: '<p><strong>Sliding</strong> panels run on tracks and slide behind each other, so part of the opening is always covered by stacked glass. <strong>Folding</strong> (bi-fold) panels are hinged together and fold to one or both sides, opening almost the full width. See our <a href="/sliding-glass-walls/">sliding and folding glass walls</a> for the systems we install.</p>' },
    { h: 'View and opening width', html: '<p>Sliding systems have fewer frames, so when closed the view is wider and cleaner, which suits a sea, golf or garden view that you mostly enjoy from inside. Folding systems win when a completely clear opening matters, for example joining a living room to a pool deck for parties.</p>' },
    { h: 'Heat, sand and wind', html: '<p>In the UAE the doors stay closed most of the summer, so seals and glass matter more than how they open. Ask for solar-control or low-e insulated glass and good brush or gasket seals against dust. Large sliding panels with fewer joints are often easier to seal. Exposed rooftops and coastal plots need panels and locks rated for the wind load.</p>' },
    { h: 'Thresholds and tracks', html: '<p>A recessed bottom track gives a level step-free threshold, but it has to be planned with the floor finish and drainage so winter rain and wash water drain away. On existing floors a low-profile surface track is usual. Tracks collect sand, so choose a design that is easy to vacuum.</p>' },
    { h: 'Daily use and cleaning', html: '<p>Sliding doors open with one panel for a quick step outside. Folding doors usually open as a set, though many have a single "traffic door". Both need tracks vacuumed and wiped regularly in dusty months. Our <a href="/guides/pergola-maintenance-uae/">maintenance guide</a> has a simple routine.</p>' },
    { h: 'Closing the sides of a pergola', html: '<p>Glass walls are a popular way to turn a <a href="/pergolas/bioclimatic-louvered-pergola/">bioclimatic pergola</a> into a room you can use in winter, or to enclose a <a href="/glass-rooms/">glass room</a>. Sliding panels are the more common choice here because they fit between posts neatly. Our group site <a href="https://ecopergola.ae/" rel="noopener">Eco Pergola</a> shows more pergola and enclosure options.</p>' },
  ],
  faqs: [
    { q: 'Which is cheaper, sliding or folding glass doors?', a: '<p>It depends on the system and size. Folding doors have more hinges and hardware per metre; large sliding panels need heavier glass and tracks. We quote both when either would suit your opening.</p>' },
    { q: 'Do glass doors need approval in Dubai?', a: '<p>Replacing doors in an existing opening often does not, but enclosing a terrace or the sides of a pergola usually needs community approval. See our <a href="/guides/pergola-permit-noc-dubai/">NOC guide</a>.</p>' },
  ],
  related: [
    { href: '/sliding-glass-walls/', kicker: 'System', title: 'Sliding glass walls', more: 'View' },
    { href: '/guides/glass-room-uae-heat/', kicker: 'Guide', title: 'Glass rooms in UAE heat', more: 'Read' },
    { href: '/contact/', kicker: 'Survey', title: 'Book a free survey', more: 'Contact' },
  ],
});

const glassRoomCost = article({
  path: 'guides/glass-room-cost-dubai',
  published: '2026-12-21',
  kicker: 'Pricing',
  title: 'Glass Room Cost in Dubai: What Affects Price | Eco Smart Line',
  description: 'What decides the price of a glass room, sunroom or winter garden in Dubai: size, roof, glass type, opening walls, air conditioning, finish and approvals.',
  h1: 'What decides the price of a glass room in Dubai',
  intro: 'Glass rooms vary more in price than most home projects, because the glass, roof and opening walls can be specified in many ways. Here is what moves the number, so you can compare quotations fairly.',
  readMins: 5,
  sections: [
    { h: 'Size and shape', html: '<p>Area matters, but so does shape. A simple rectangle against one wall costs less per square metre than an L-shape, a corner room or a freestanding room with four glazed sides. Larger glass panels look better but need heavier frames and more lifting on site.</p>' },
    { h: 'The roof', html: '<p>The roof is one of the biggest choices. A solid insulated roof keeps the room coolest. A <a href="/pergolas/glass-roof-pergola/">glass roof</a> gives light but needs solar-control glass and often shading. A <a href="/pergolas/bioclimatic-louvered-pergola/">louvred bioclimatic roof</a> with glass sides costs more but lets you vent hot air. Read <a href="/guides/glass-room-uae-heat/">how glass rooms cope with UAE heat</a> before choosing.</p>' },
    { h: 'Glass type', html: '<p>Single toughened glass is the most economical. Double-glazed units with low-e or solar-control coating cost more but make a real difference to heat and AC running costs in the UAE. Laminated glass adds safety for roofs and large panels.</p>' },
    { h: 'Fixed or opening walls', html: '<p>Fixed glass is the cheapest per metre. <a href="/sliding-glass-walls/">Sliding or folding walls</a> add tracks, hardware and seals, and are priced per panel. Our <a href="/guides/sliding-vs-folding-glass-doors-uae/">sliding vs folding guide</a> explains the difference.</p>' },
    { h: 'Air conditioning, lighting and finish', html: '<p>If you want to use the room in summer, plan AC, power and lighting at design stage. Thermally broken frames and special colours or wood-effect finishes add cost. Retrofitting any of these later costs more than planning them in.</p>' },
    { h: 'Site work and approvals', html: '<p>Floor levelling, foundations, waterproofing and access can add cost. Enclosing a terrace usually needs community approval and drawings; see our <a href="/guides/pergola-permit-noc-dubai/">NOC guide</a>. For pergola price ranges, see the <a href="https://ecopergola.ae/guides/pergola-cost-dubai" rel="noopener">Eco Pergola cost guide</a>.</p>' },
  ],
  faqs: [
    { q: 'Is a glass room cheaper than a home extension?', a: '<p>Usually yes, because it needs less concrete and masonry and is built faster. Final cost depends on the roof, glass and AC you choose.</p>' },
    { q: 'How do I get an accurate glass room price?', a: '<p>Send photos and rough sizes on WhatsApp or book a free survey in Dubai. We itemise roof, glass, walls and extras so you can compare options.</p>' },
  ],
  related: [
    { href: '/glass-rooms/', kicker: 'System', title: 'Glass rooms', more: 'View' },
    { href: '/guides/pergola-cost-dubai/', kicker: 'Guide', title: 'Pergola price guide', more: 'Read' },
    { href: '/contact/', kicker: 'Quote', title: 'Request a quote', more: 'Contact' },
  ],
});

const carPark = article({
  path: 'guides/car-parking-pergola-villa-dubai',
  published: '2026-12-24',
  kicker: 'Parking',
  title: 'Car Parking Pergolas for Villas in Dubai | Eco Smart Line',
  description: 'Planning a car parking pergola or carport at a Dubai villa: aluminium vs shade sails, post positions, roof options, heat, drainage and approvals.',
  h1: 'Car parking pergolas for Dubai villas',
  intro: 'A car parked in UAE summer sun can get very hot inside within minutes. A well-planned parking pergola keeps it cooler and protects the paint, and it can look like part of the house rather than an add-on.',
  readMins: 4,
  sections: [
    { h: 'Aluminium pergola or shade sail?', html: '<p>Fabric shade sails and steel car park shades are common and economical. An <a href="/pergolas/aluminium-pergola/">aluminium pergola</a> costs more but does not rust, needs no fabric replacement, and can match your windows, gates and garden pergola in colour. For villas where looks matter, aluminium is usually the better long-term choice.</p>' },
    { h: 'Post positions and turning space', html: '<p>Posts must leave room to open car doors, turn in and out of the gate, and walk past. Cantilevered or wall-mounted designs reduce posts in the way. We mark post positions on the drawing so you can check them against your cars before fabrication.</p>' },
    { h: 'Roof options', html: '<p>A solid insulated roof gives full shade and keeps rain off. Slatted roofs look lighter but let some sun and rain through. A <a href="/pergolas/bioclimatic-louvered-pergola/">louvred roof</a> is less common for parking but works where the space doubles as an outdoor seating area.</p>' },
    { h: 'Heat, dust and drainage', html: '<p>Light colours stay cooler in direct sun. Solid roofs need gutters and downpipes that drain away from the driveway and gate. Plan any lighting or EV charger cabling before installation.</p>' },
    { h: 'Approvals', html: '<p>Most Dubai communities have rules on parking shade height, colour and position, and many need an NOC before work starts. See our <a href="/guides/pergola-permit-noc-dubai/">NOC guide</a>.</p>' },
    { h: 'Larger and commercial parking', html: '<p>For multi-bay, office, school or mall parking shades, our group company Eco Pergola runs a dedicated <a href="https://ecopergola.ae/services/car-parking-pergola-dubai" rel="noopener">car parking pergola service in Dubai</a>.</p>' },
  ],
  faqs: [
    { q: 'How many cars can one parking pergola cover?', a: '<p>Any number, in bays. A typical villa pergola covers one to three cars; larger spans need deeper beams or extra posts.</p>' },
    { q: 'Can the parking pergola match my garden pergola?', a: '<p>Yes. We can use the same profiles and RAL colour so the parking pergola and garden pergola look like one design.</p>' },
  ],
  related: [
    { href: '/pergolas/aluminium-pergola/', kicker: 'System', title: 'Aluminium pergolas', more: 'View' },
    { href: '/guides/pergola-cost-dubai/', kicker: 'Guide', title: 'Pergola price guide', more: 'Read' },
    { href: '/contact/', kicker: 'Survey', title: 'Book a free survey', more: 'Contact' },
  ],
});

const otherEmirates = article({
  path: 'guides/pergola-abu-dhabi-sharjah',
  published: '2026-12-28',
  kicker: 'Other Emirates',
  title: 'Pergolas in Abu Dhabi, Sharjah & Northern Emirates | Eco Smart Line',
  description: 'Planning a pergola or glass room outside Dubai: approvals in Abu Dhabi and Sharjah, coastal and desert conditions, surveys, delivery and installation.',
  h1: 'Pergolas and glass rooms outside Dubai',
  intro: 'We build from our Dubai workshop for villas across the UAE. Projects in Abu Dhabi, Sharjah and the Northern Emirates follow the same design steps, with a few local differences worth knowing.',
  readMins: 4,
  sections: [
    { h: 'Approvals differ by emirate and community', html: '<p>Each emirate has its own municipality rules, and gated communities add their own design guidelines on top. In Abu Dhabi and Sharjah, as in Dubai, structures in villa gardens and on terraces usually need approval before work starts. We prepare the drawings these applications ask for. The steps are similar to those in our <a href="/guides/pergola-permit-noc-dubai/">Dubai NOC guide</a>; always confirm with your community or municipality.</p>' },
    { h: 'Coastal plots', html: '<p>Waterfront homes in Abu Dhabi, Ras Al Khaimah and Umm Al Quwain face salt air and stronger wind. Powder-coated aluminium handles salt well with regular fresh-water rinsing, and fixings should be stainless steel. Wind loads need planning for exposed plots, as on <a href="/guides/rooftop-terrace-pergola-dubai/">rooftops</a>.</p>' },
    { h: 'Inland and desert areas', html: '<p>Inland areas such as Al Ain get higher summer heat and more dust. A <a href="/pergolas/bioclimatic-louvered-pergola/">louvred roof</a> that vents hot air, light colours and good seals on any <a href="/glass-rooms/">glass room</a> make the biggest difference.</p>' },
    { h: 'Survey, delivery and installation', html: '<p>For projects outside Dubai, send your location, photos and rough sizes on WhatsApp first. We confirm a survey date, then fabricate in our workshop so the crew spends the minimum time on site. See the <a href="/areas/">areas we serve</a>.</p>' },
    { h: 'Wider group support', html: '<p>Eco Smart Line is part of the <a href="https://ecopergola.ae/" rel="noopener">Eco Pergola</a> group, which also handles larger residential and commercial shade projects across the Emirates.</p>' },
  ],
  faqs: [
    { q: 'Is the survey free outside Dubai?', a: '<p>Surveys in Dubai are free. Outside Dubai, share your location and we will confirm the survey arrangement before booking.</p>' },
    { q: 'Do prices change outside Dubai?', a: '<p>The structure costs the same; travel, delivery and installation days are planned per project and shown clearly in the quotation.</p>' },
  ],
  related: [
    { href: '/areas/', kicker: 'Coverage', title: 'Areas we serve', more: 'View' },
    { href: '/guides/pergola-cost-dubai/', kicker: 'Guide', title: 'Pergola price guide', more: 'Read' },
    { href: '/contact/', kicker: 'Quote', title: 'Request a quote', more: 'Contact' },
  ],
});

const guides = [cost, noc, compare, glassHeat, maintenance, rooftop, smart, comfort, glassWalls, glassRoomCost, carPark, otherEmirates];

const hub = {
  path: 'guides',
  title: 'Pergola & Glass Room Buying Guides UAE | Eco Smart Line',
  description: 'Practical guides for UAE homeowners: pergola prices, NOC approvals, pergola types, smart pergolas, lighting, rooftops and glass rooms.',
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
