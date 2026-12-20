/** Site-wide facts: name, contact details, hours and navigation. Schema (src/lib/schema.ts) reads from here. */

export const SITE_URL = 'https://comptaxsolutions.com';

export const business = {
  name: 'Comprehensive Tax & Financial Solutions',
  shortName: 'Comptax Solutions',
  tagline: 'Empowering Financial Freedom',
  phone: '(757) 745-7348',
  phoneDisplay: '(757)745-7348',
  telHref: 'tel:757-745-7348',
  fax: '(757) 745-7330',
  email: 'admin@comptaxsolutions.com',
  address: {
    street: '13478 Carrollton Blvd, Suite Q1',
    streetShort: '13478 Carrollton Blvd, Ste Q1',
    city: 'Carrollton',
    region: 'VA',
    postalCode: '23314',
    country: 'US',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=13478+Carrollton+Blvd+Ste+Q1+Carrollton+VA+23314',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=13478+Carrollton+Blvd%2C+Ste+Q1%2C+Carrollton%2C+VA%2C+23314&t=m&z=14&output=embed&iwloc=near',
  hours: [
    { label: 'Monday Through Friday', value: '10am-7pm', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:00', closes: '19:00' },
    { label: 'Saturday', value: '10am-5pm', days: ['Saturday'], opens: '10:00', closes: '17:00' },
    { label: 'Sunday', value: 'Appointment only' },
  ],
};

export const LIGHTGALLERY_LICENSE_KEY = '';

/** Cloudflare Turnstile site key (public). Empty until go-live; set with TURNSTILE_HOSTNAMES in wrangler.jsonc. */
export const TURNSTILE_SITEKEY = '0x4AAAAAAG5FfNspumHXq3s0';

/** Service pages, in menu order (header "Our Services" dropdown). */
export const services = [
  { href: '/financial-planning/', label: 'Financial Planning' },
  { href: '/tax-preparation/', label: 'Tax Preparation' },
  { href: '/lending-solutions/', label: 'Lending Solutions' },
  { href: '/financial-management/', label: 'Financial Management' },
  { href: '/small-business/', label: 'Small Business' },
  { href: '/credit-repair/', label: 'Credit Repair' },
];

/** Footer "Solutions" menu. */
export const footerSolutions = [
  { href: '/small-business/', label: 'Small Business' },
  { href: '/door-dash-taxpayer/', label: 'Independent Contractors' },
  { href: '/independent-taxpayer/', label: 'Independent Taxpayer' },
  { href: '/contact-us/', label: 'Schedule Free Consultation' },
  // Added in the rebuild (links the location pages).
  { href: '/service-areas/', label: 'Service Areas' },
];
