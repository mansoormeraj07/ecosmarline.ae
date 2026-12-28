import { site, emirates } from '../site.config.mjs';
import { h } from '../lib/html.mjs';
import { ctaBand, faqBlock, icon, quoteForm, picture } from '../lib/layout.mjs';
import { cards, processSection, split } from '../lib/templates.mjs';
import { artFor } from '../lib/art.mjs';
import * as schema from '../lib/schema.mjs';

const home = { name: 'Home', href: '/' };
const crumb = (name, href) => [home, { name, href }];

// ---------------------------------------------------------------- About
const about = {
  path: 'about',
  title: 'About Eco Smart Line | Outdoor Living Studio in Dubai',
  description: 'Eco Smart Line designs, fabricates and installs pergolas, glass rooms and sliding glass walls from its workshop in Al Quoz, Dubai. Meet the studio.',
  breadcrumbs: crumb('About', '/about/'),
  priority: 0.6,
};
about.schema = [schema.organization(), schema.localBusiness(), schema.breadcrumbList(about.breadcrumbs)];
about.body = h`
<section class="page-hero page-hero--simple"><div class="wrap">
  <p class="eyebrow">About</p>
  <h1>An outdoor-living studio with its own workshop</h1>
  <p class="lead">Eco Smart Line focuses on one thing: aluminium and glass structures that make UAE outdoor spaces comfortable for more of the year.</p>
</div></section>
${split({
  eyebrow: 'Who we are',
  title: 'Part of a Dubai aluminium and glass group',
  html: `<p>We are the outdoor-living studio of a group that has worked in aluminium and glass in the UAE for ${site.facts.years} years, on facades, doors and windows, handrails and pergolas. Our sister companies are <a href="https://ecopergola.ae" rel="noopener">Eco Pergola</a> and <a href="https://www.ecosmartline.com" rel="noopener">Eco Smart Line facades &amp; doors</a>.</p>
<p>That background matters outdoors. Pergolas and glass rooms are small buildings: they need proper structure, waterproofing, drainage and glazing knowledge, not only a nice design.</p>`,
  figure: `<div class="art-wrap">${artFor.fixed}</div>`,
})}
<section class="section tint"><div class="wrap">
  <div class="section-head reveal"><p class="eyebrow">How we work</p><h2>Principles</h2></div>
  <ul class="proof-list proof-list--4">
    <li class="reveal"><h3>Design for use</h3><p>We start from how you want to use the space and when, then choose the system.</p></li>
    <li class="reveal"><h3>Build it ourselves</h3><p>Fabrication in our Al Quoz workshop and installation by our own crew.</p></li>
    <li class="reveal"><h3>Say what it does</h3><p>Clear specifications and honest limits, in writing, before you sign.</p></li>
    <li class="reveal"><h3>Stay reachable</h3><p>One number for questions, care visits and service after handover.</p></li>
  </ul>
</div></section>
${processSection()}
<section class="section"><div class="wrap two-col">
  <div class="reveal"><p class="eyebrow">Visit</p><h2>Workshop and office</h2></div>
  <div class="prose reveal">
    <p>${site.address.street}, ${site.address.locality}, United Arab Emirates<br>${site.address.poBox}</p>
    <p>${site.hours.days}, 8:00 am – 6:00 pm</p>
    <p>Please call or message before visiting so the right person is available.</p>
    <p><a class="btn btn--small" href="tel:${site.phoneE164}" data-track="call_click">${icon.phone} ${site.phoneDisplay}</a></p>
  </div>
</div></section>
${ctaBand()}`;

// ---------------------------------------------------------------- Projects
const projects = {
  path: 'projects',
  title: 'Pergola & Glass Room Projects Dubai | Eco Smart Line',
  description: 'Outdoor-living projects by our group in Dubai: bioclimatic pergolas, glass rooms, sliding doors and restaurant pergolas. Case studies with systems used.',
  breadcrumbs: crumb('Projects', '/projects/'),
  priority: 0.7,
};
projects.schema = [schema.breadcrumbList(projects.breadcrumbs)];
const projectList = [
  {
    title: 'Private villa, Dubai Hills',
    kicker: 'Residential · 2025',
    text: 'Bioclimatic pergola, gazebo glass rooms, minimal and slim sliding doors, folding doors and glass partitions for a family villa.',
    href: 'https://ecopergola.ae/projects/jayadeep-villa',
    figure: `<div class="art-wrap">${artFor.glassRoom}</div>`,
    more: 'View photos on Eco Pergola',
  },
  {
    title: 'Neem Lounge Restaurant & Café',
    kicker: 'Hospitality · Dubai',
    text: 'Pergolas for an outdoor dining terrace, designed to keep covers comfortable in the cooler months.',
    href: 'https://ecopergola.ae/projects/neem-lounge-restaurant-cafe',
    figure: `<div class="art-wrap">${artFor.fixed}</div>`,
    more: 'View photos on Eco Pergola',
  },
];
projects.body = h`
<section class="page-hero page-hero--simple"><div class="wrap">
  <p class="eyebrow">Projects</p>
  <h1>Outdoor-living projects</h1>
  <p class="lead">Selected work by our group's workshop and installation team. Each entry lists the systems used, so you can compare with what you have in mind.</p>
</div></section>
<section class="section"><div class="wrap">
  <ul class="cards cards--projects">
    ${projectList.map((p, i) => h`<li class="card reveal" style="--d:${i}"><a class="card-link" href="${p.href}" rel="noopener">
      <div class="card-fig">${p.figure}</div>
      <div class="card-body"><p class="card-kicker">${p.kicker}</p><h2 class="h3">${p.title}</h2><p>${p.text}</p><span class="card-more">${p.more} ${icon.arrow}</span></div>
    </a></li>`)}
  </ul>
  <p class="muted note">Project photographs for this site are being prepared. Illustrations above are drawings, not photos of the projects. More case studies, including sizes and systems, will be added as they are documented.</p>
</div></section>
${ctaBand({ title: 'Have a similar project in mind?' })}`;

// ---------------------------------------------------------------- Areas
const dubaiAreas = ['Palm Jumeirah', 'Emirates Hills', 'Dubai Hills Estate', 'Arabian Ranches', 'Jumeirah', 'Al Barsha', 'Dubai Marina', 'Business Bay', 'Downtown Dubai', 'Jumeirah Golf Estates', 'Tilal Al Ghaf', 'Mudon', 'DAMAC Hills', 'Al Furjan', 'The Springs & The Meadows', 'Jumeirah Village'];
const areas = {
  path: 'areas',
  title: 'Pergola Installation Dubai & UAE | Areas We Serve',
  description: 'We survey and install pergolas, glass rooms and sliding glass walls across Dubai communities and the other Emirates, from our workshop in Al Quoz.',
  breadcrumbs: crumb('Areas we serve', '/areas/'),
  priority: 0.6,
};
areas.schema = [schema.localBusiness(), schema.breadcrumbList(areas.breadcrumbs)];
areas.body = h`
<section class="page-hero page-hero--simple"><div class="wrap">
  <p class="eyebrow">Areas we serve</p>
  <h1>Pergola and glass room installation across the UAE</h1>
  <p class="lead">Our workshop is in Al Quoz, Dubai. We survey and install throughout Dubai and take on projects in every Emirate.</p>
</div></section>
<section class="section"><div class="wrap two-col">
  <div class="reveal"><p class="eyebrow">Dubai</p><h2>Communities we often work in</h2><p>Each master community has its own design guidelines. We check them before design so your NOC application goes smoothly. See the <a href="/guides/pergola-permit-noc-dubai/">approvals guide</a>.</p></div>
  <ul class="area-list reveal">${dubaiAreas.map((a) => `<li>${a}</li>`)}</ul>
</div></section>
<section class="section tint"><div class="wrap two-col">
  <div class="reveal"><p class="eyebrow">Other Emirates</p><h2>Abu Dhabi, Sharjah and beyond</h2><p>For projects outside Dubai, send your location on WhatsApp. We confirm survey dates and plan fabrication and installation so the crew is on site for the minimum time. Read our <a href="/guides/pergola-abu-dhabi-sharjah/">guide to projects outside Dubai</a>.</p></div>
  <ul class="area-list reveal">${emirates.filter((e) => e !== 'Dubai').map((a) => `<li>${a}</li>`)}</ul>
</div></section>
${ctaBand()}`;

// ---------------------------------------------------------------- FAQ (sitewide)
const allFaqs = [
  { q: 'What do you build?', a: '<p>Bioclimatic louvred pergolas, fixed aluminium pergolas, glass-roof pergolas and canopies, glass rooms and enclosures, and sliding and folding glass walls.</p>' },
  { q: 'Where are you based?', a: `<p>Our workshop and office are in ${site.address.street}, Dubai. We work across the UAE.</p>` },
  { q: 'Is the site survey free?', a: '<p>Yes, surveys in Dubai are free and without obligation. Outside Dubai, share your location and we will confirm.</p>' },
  { q: 'Do you handle the community NOC?', a: '<p>We prepare the drawings and specifications that NOC applications usually require and guide you through the submission. Read the <a href="/guides/pergola-permit-noc-dubai/">approvals guide</a>.</p>' },
  { q: 'Which colours are available?', a: '<p>Powder coat in RAL colours, with textured, metallic and wood-effect finishes on request. Lighter colours stay cooler in direct sun.</p>' },
  { q: 'Do you offer warranty and after-sales service?', a: '<p>Warranty terms depend on the system and components chosen and are stated in writing in every quotation. We also provide care visits and repairs for structures we install.</p>' },
  { q: 'How quickly do you reply?', a: `<p>Within one working day, and usually much faster on <a href="${site.whatsapp}" target="_blank" rel="noopener">WhatsApp</a> during working hours (${site.hours.days}, 8 am – 6 pm).</p>` },
];
const faq = {
  path: 'faq',
  title: 'FAQ: Pergolas & Glass Rooms in Dubai | Eco Smart Line',
  description: 'Answers about our pergolas, glass rooms and sliding glass walls: surveys, approvals, colours, warranty, service areas and response times.',
  breadcrumbs: crumb('FAQ', '/faq/'),
  priority: 0.5,
  faqs: allFaqs,
};
faq.schema = [schema.breadcrumbList(faq.breadcrumbs), schema.faqPage(allFaqs)];
faq.body = h`
<section class="page-hero page-hero--simple"><div class="wrap"><p class="eyebrow">FAQ</p><h1>Frequently asked questions</h1><p class="lead">General questions about working with us. Each system page also has its own FAQ.</p></div></section>
${faqBlock(allFaqs, { title: 'Working with Eco Smart Line', id: 'general' })}
${ctaBand()}`;

// ---------------------------------------------------------------- Contact
const contact = {
  path: 'contact',
  title: 'Contact & Free Quote | Eco Smart Line Dubai',
  description: `Request a quote or free site survey for a pergola, glass room or sliding glass walls. WhatsApp or call ${site.phoneDisplay}. Al Quoz, Dubai.`,
  breadcrumbs: crumb('Contact', '/contact/'),
  priority: 0.8,
};
contact.schema = [schema.localBusiness(), schema.breadcrumbList(contact.breadcrumbs)];
contact.body = h`
<section class="page-hero page-hero--simple"><div class="wrap">
  <p class="eyebrow">Contact</p>
  <h1>Request a quote or a free site survey</h1>
  <p class="lead">The fastest way to start is WhatsApp: send a few photos of the space and rough sizes. Prefer a form? Fill it in below and we reply within one working day.</p>
</div></section>
<section class="section quote-section" id="quote"><div class="wrap quote-inner">
  <div class="reveal">
    <ul class="contact-cards">
      <li><a href="${site.whatsapp}?text=${encodeURIComponent('Hello Eco Smart Line, I would like a quote.')}" target="_blank" rel="noopener" data-track="whatsapp_click">${icon.wa}<span><strong>WhatsApp</strong>${site.phoneDisplay}</span></a></li>
      <li><a href="tel:${site.phoneE164}" data-track="call_click">${icon.phone}<span><strong>Call</strong>${site.phoneDisplay}</span></a></li>
      <li><a href="mailto:${site.emails[0]}">${icon.mail}<span><strong>Email</strong>${site.emails[0]}<br>${site.emails[1]}</span></a></li>
      <li><div>${icon.pin}<span><strong>Workshop</strong>${site.address.street}, ${site.address.locality}<br>${site.address.poBox}</span></div></li>
      <li><div>${icon.clock}<span><strong>Hours</strong>${site.hours.days}, 8 am – 6 pm</span></div></li>
    </ul>
  </div>
  <div class="reveal"><h2 class="h3">Quotation request</h2>${quoteForm()}</div>
</div></section>
<section class="section map-section"><div class="wrap">
  <a class="map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Al Quoz Industrial Area 3, Dubai')}" target="_blank" rel="noopener">${icon.pin} Open Al Quoz Industrial Area 3 in Google Maps</a>
</div></section>`;

// ---------------------------------------------------------------- Thank you (noindex)
const thanks = {
  path: 'thank-you',
  title: 'Thank you | Eco Smart Line',
  description: 'Your enquiry has been received.',
  noindex: true,
  sitemap: false,
  breadcrumbs: null,
  body: h`<section class="page-hero page-hero--simple"><div class="wrap narrow">
  <p class="eyebrow">Received</p><h1>Thank you. Your enquiry is with us.</h1>
  <p class="lead">We reply within one working day. For anything urgent, message us on WhatsApp.</p>
  <p><a class="btn" href="${site.whatsapp}" target="_blank" rel="noopener" data-track="whatsapp_click">${icon.wa} WhatsApp ${site.phoneDisplay}</a> <a class="btn btn--ghost" href="/guides/">Read our guides</a></p>
</div></section>`,
};

// ---------------------------------------------------------------- Privacy
const privacy = {
  path: 'privacy',
  title: 'Privacy Notice | Eco Smart Line',
  description: 'How Eco Smart Line handles the personal information you send through this website.',
  breadcrumbs: crumb('Privacy', '/privacy/'),
  priority: 0.2,
  body: h`<section class="page-hero page-hero--simple"><div class="wrap narrow"><p class="eyebrow">Legal</p><h1>Privacy notice</h1><p class="meta">Last updated 7 December 2026</p></div></section>
<section class="section"><div class="wrap narrow prose">
<h2>What we collect</h2><p>When you send an enquiry we receive your name, email, phone number, location, the service you are interested in and your message. Our server also records the time of the request and your IP address for security and spam prevention.</p>
<h2>How we use it</h2><p>Only to reply to your enquiry, prepare quotations and deliver the work you ask for. We do not sell your information or use it for unrelated marketing.</p>
<h2>Who receives it</h2><p>Enquiries are emailed to our team at ${site.emails.join(' and ')}, and a backup copy is kept in a private area of our web server so no enquiry is lost. Our email and hosting providers process the data on our behalf.</p>
<h2>Analytics</h2><p>If analytics are enabled on this site, we use them to understand which pages are useful. They do not identify you personally to us.</p>
<h2>How long we keep it</h2><p>We keep enquiry emails as long as needed for the enquiry and any resulting project, and for legal and accounting requirements.</p>
<h2>Your choices</h2><p>To ask what we hold about you, or to have it corrected or deleted, email <a href="mailto:${site.emailDisplay}">${site.emailDisplay}</a>.</p>
</div></section>`,
};

// ---------------------------------------------------------------- 404
const notFound = {
  path: '404',
  outFile: '404.html',
  title: 'Page not found | Eco Smart Line',
  description: 'The page you were looking for could not be found.',
  noindex: true,
  sitemap: false,
  body: h`<section class="page-hero page-hero--simple"><div class="wrap narrow">
  <p class="eyebrow">404</p><h1>This page isn't here</h1>
  <p class="lead">It may have moved when we rebuilt the site. Try one of these:</p>
  <ul class="link-list"><li><a href="/">Home</a></li><li><a href="/pergolas/">Pergolas</a></li><li><a href="/glass-rooms/">Glass rooms</a></li><li><a href="/guides/">Guides</a></li><li><a href="/contact/">Contact</a></li></ul>
</div></section>`,
};

export default [about, projects, areas, faq, contact, thanks, privacy, notFound];
