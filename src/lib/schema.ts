/** JSON-LD builders. The business is an AccountingService with a public office in Carrollton, VA. */
import { business, services, SITE_URL } from '../data/site';
import { locations, type Location } from '../data/locations';

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export type Faq = { q: string; a: string };

const stripTags = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
export const abs = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path}`);

export function cityPlace(c: Location) {
  return {
    '@type': 'City',
    '@id': `${SITE_URL}/#place-${c.slug}`,
    name: `${c.name}, VA`,
    geo: { '@type': 'GeoCoordinates', latitude: c.geo.latitude, longitude: c.geo.longitude },
    containedInPlace: { '@type': 'AdministrativeArea', name: c.county ? `${c.county}, Virginia` : 'Virginia' },
    sameAs: c.wikipedia,
  };
}

export const areaServed = () => [
  ...locations.map(cityPlace),
  { '@type': 'Place', name: 'Hampton Roads, Virginia' },
  { '@type': 'State', name: 'Virginia' },
];

/** The business entity: AccountingService (a LocalBusiness) with its office address and hours. */
export function businessSchema() {
  const a = business.address;
  return {
    '@context': 'https://schema.org',
    '@type': ['AccountingService', 'FinancialService'],
    '@id': BUSINESS_ID,
    name: business.name,
    alternateName: business.shortName,
    slogan: business.tagline,
    description:
      'Tax preparation, financial planning, lending solutions, financial management, small business and credit repair services from Carrollton, Virginia.',
    url: `${SITE_URL}/`,
    logo: abs('/images/logo.png'),
    image: abs('/images/logo.png'),
    email: business.email,
    telephone: '+1-757-745-7348',
    faxNumber: '+1-757-745-7330',
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.city,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    hasMap: business.mapsUrl,
    openingHoursSpecification: business.hours
      .filter((h) => h.days)
      .map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: h.days!.map((d) => `https://schema.org/${d}`),
        opens: h.opens,
        closes: h.closes,
      })),
    areaServed: areaServed(),
    knowsAbout: ['Tax preparation', 'Financial planning', 'Retirement planning', 'Small business taxes', 'Lending', 'Credit repair', 'Bookkeeping', 'Independent contractor taxes'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Tax & Financial Services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.label, url: abs(s.href) },
      })),
    },
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer service', telephone: '+1-757-745-7348', email: business.email, areaServed: 'US-VA', availableLanguage: 'English' }],
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: business.name,
    alternateName: business.shortName,
    url: `${SITE_URL}/`,
    publisher: { '@id': BUSINESS_ID },
    inLanguage: 'en-US',
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${abs(items[items.length - 1].path)}#breadcrumb`,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function faqSchema(faqs: Faq[], path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${abs(path)}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: stripTags(f.q),
      acceptedAnswer: { '@type': 'Answer', text: stripTags(f.a) },
    })),
  };
}

export function serviceSchema(opts: { name: string; serviceType: string; description: string; path: string; city?: Location }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${abs(opts.path)}#service`,
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: abs(opts.path),
    provider: { '@id': BUSINESS_ID },
    areaServed: opts.city ? cityPlace(opts.city) : areaServed(),
  };
}

export function articleSchema(p: { title: string; description?: string; path: string; image?: string; datePublished: Date; dateModified?: Date; section?: string[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${abs(p.path)}#article`,
    headline: p.title,
    description: p.description,
    image: p.image ? abs(p.image) : undefined,
    datePublished: p.datePublished.toISOString(),
    dateModified: (p.dateModified ?? p.datePublished).toISOString(),
    author: { '@id': BUSINESS_ID },
    publisher: { '@id': BUSINESS_ID },
    mainEntityOfPage: abs(p.path),
    articleSection: p.section,
    inLanguage: 'en-US',
  };
}
