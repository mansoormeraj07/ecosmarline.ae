// Single source of truth for business facts used across every page.
// Change a value here and rebuild; never hard-code these in page files.

export const site = {
  name: 'Eco Smart Line',
  legalNote: 'Part of the Eco Pergola group, Dubai',
  domain: 'ecosmartline.ae',
  url: 'https://ecosmartline.ae',
  locale: 'en_AE',
  lang: 'en',
  tagline: 'Outdoor architecture for the UAE climate',

  // Contact. The phone/WhatsApp number comes from the owner's brief.
  phoneDisplay: '+971 55 339 1907',
  phoneE164: '+971553391907',
  whatsapp: 'https://wa.me/971553391907',
  emails: ['info@ecopergola.ae', 'info@ecosmartline.com'],
  emailDisplay: 'info@ecosmartline.com',

  address: {
    street: 'Al Quoz Industrial Area 3',
    locality: 'Dubai',
    region: 'Dubai',
    country: 'AE',
    poBox: 'P.O. Box 390774',
  },
  // Approximate centre of Al Quoz Industrial Area 3 (for LocalBusiness schema only).
  geo: { lat: 25.1336, lng: 55.2236 },
  hours: { days: 'Monday to Saturday', open: '08:00', close: '18:00' },

  // Verified facts shared with the group's sister companies (same ownership, same workshop).
  // Keep claims here limited to what the owner has confirmed.
  facts: {
    years: '10+',
    yearsNote: 'years of aluminium and glass work in the UAE',
  },

  sister: [
    { name: 'Eco Pergola', url: 'https://ecopergola.ae', note: 'Aluminium, glass and facade contracting' },
    { name: 'Eco Smart Line (facades & doors)', url: 'https://www.ecosmartline.com', note: 'Facades, doors and glazing systems' },
  ],

  // Website developer credit (footer), as on the sister sites.
  developer: { name: 'Heptix Technologies', url: 'https://heptix.ae/', phone: '+971 58 902 1050' },

  // IndexNow (Bing, Yandex, Seznam…): public key, served as /<key>.txt. Not a secret.
  indexNowKey: 'd0c5f61619c6df5f0c85ae9093636ad1',

  // Tracking IDs. Leave empty until the owner shares the real property IDs.
  tracking: {
    ga4: '',             // e.g. G-XXXXXXXXXX
    gtm: '',             // e.g. GTM-XXXXXXX
    clarity: '',         // Microsoft Clarity project id (only if approved)
    googleVerification: '',
    bingVerification: '',
  },
};

export const services = [
  { slug: 'pergolas/bioclimatic-louvered-pergola', short: 'Bioclimatic pergola', label: 'Bioclimatic louvred pergolas' },
  { slug: 'pergolas/aluminium-pergola', short: 'Aluminium pergola', label: 'Fixed aluminium pergolas' },
  { slug: 'pergolas/glass-roof-pergola', short: 'Glass-roof pergola', label: 'Glass-roof pergolas & canopies' },
  { slug: 'glass-rooms', short: 'Glass rooms', label: 'Glass rooms & enclosures' },
  { slug: 'sliding-glass-walls', short: 'Sliding glass walls', label: 'Sliding & folding glass walls' },
];

// Shown in form dropdowns.
export const serviceOptions = [
  'Bioclimatic / louvred pergola',
  'Fixed aluminium pergola',
  'Glass-roof pergola or canopy',
  'Glass room / enclosure',
  'Sliding or folding glass walls',
  'Not sure yet – need advice',
];

export const emirates = ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Umm Al Quwain', 'Ras Al Khaimah', 'Fujairah'];
