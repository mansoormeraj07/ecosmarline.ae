import { site, services, emirates } from '../site.config.mjs';
import { urlFor } from './html.mjs';

const ORG_ID = `${site.url}/#organization`;
const BIZ_ID = `${site.url}/#business`;
const SITE_ID = `${site.url}/#website`;

export const organization = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORG_ID,
  name: site.name,
  url: site.url + '/',
  logo: `${site.url}/assets/logo-512.png`,
  email: site.emailDisplay,
  telephone: site.phoneE164,
  sameAs: site.sister.map((s) => s.url),
});

export const localBusiness = () => ({
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': BIZ_ID,
  name: site.name,
  url: site.url + '/',
  image: `${site.url}/assets/og-default.jpg`,
  logo: `${site.url}/assets/logo-512.png`,
  telephone: site.phoneE164,
  email: site.emailDisplay,
  parentOrganization: { '@id': ORG_ID },
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
    postOfficeBoxNumber: site.address.poBox.replace(/\D/g, ''),
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: site.hours.open,
      closes: site.hours.close,
    },
  ],
  areaServed: emirates.map((n) => ({ '@type': 'AdministrativeArea', name: n })),
  knowsAbout: ['Bioclimatic pergolas', 'Louvered pergolas', 'Aluminium pergolas', 'Glass roof pergolas', 'Glass rooms', 'Sunrooms', 'Sliding glass walls', 'Folding glass doors'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Pergolas and glass systems',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.label, url: `${site.url}/${s.slug}/` },
    })),
  },
});

export const website = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: site.url + '/',
  name: site.name,
  publisher: { '@id': ORG_ID },
  inLanguage: 'en-AE',
});

export const breadcrumbList = (trail) =>
  trail && trail.length > 1
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: site.url + c.href })),
      }
    : null;

export const service = ({ name, description, path, serviceType }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  serviceType: serviceType || name,
  description,
  url: site.url + urlFor(path),
  provider: { '@id': BIZ_ID },
  areaServed: [{ '@type': 'Country', name: 'United Arab Emirates' }, ...emirates.map((n) => ({ '@type': 'AdministrativeArea', name: n }))],
});

// Only for FAQs that are visible on the same page.
const stripTags = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
export const faqPage = (faqs) =>
  faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: stripTags(f.a) } })),
      }
    : null;

export const article = ({ headline, description, path, datePublished, dateModified }) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline,
  description,
  mainEntityOfPage: site.url + urlFor(path),
  datePublished,
  dateModified: dateModified || datePublished,
  author: { '@id': ORG_ID },
  publisher: { '@id': ORG_ID },
  image: `${site.url}/assets/og-default.jpg`,
  inLanguage: 'en-AE',
});
