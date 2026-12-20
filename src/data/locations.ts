/**
 * Cities served: location pages at /<slug>/ (src/pages/<slug>.astro → LocationPageLayout), the
 * /service-areas/ hub, and areaServed in the business schema. The only office is in Carrollton; never add
 * addresses or phone numbers for other cities. Drive times are approximate, from the Carrollton office.
 * Keep each city's text unique (no copy-paste between cities).
 */
import type { Faq } from '../lib/schema';

export type Location = {
  slug: string;
  name: string;
  county?: string;
  geo: { latitude: number; longitude: number };
  wikipedia: string;
  /** Short line for cards on the hub page. */
  summary: string;
  /** How far the office is, in words. */
  drive: string;
  /** Two short paragraphs about working with clients in this city. */
  intro: [string, string];
  /** Neighbourhoods and nearby areas. */
  areas: string[];
  /** Which services people here most often ask for, and why (one paragraph). */
  focus: string;
  faqs: Faq[];
};

const slug = (city: string) => `tax-preparation-${city}-va`;

export const locations: Location[] = [
  {
    slug: slug('carrollton'),
    name: 'Carrollton',
    county: 'Isle of Wight County',
    geo: { latitude: 36.9468, longitude: -76.5605 },
    wikipedia: 'https://en.wikipedia.org/wiki/Carrollton,_Virginia',
    summary: 'Our home office on Carrollton Boulevard.',
    drive: 'Our office is right here at 13478 Carrollton Blvd, Suite Q1.',
    intro: [
      'Carrollton is home. Our office sits on Carrollton Boulevard, a few minutes from the James River Bridge, so neighbors from Eagle Harbor to Rescue can stop in, drop off documents and sit down with the same team year after year.',
      'Because we live and work in Isle of Wight County, we understand the mix of commuters, retirees, small business owners and self-employed workers who make up the area, and we plan your taxes and finances with that in mind.',
    ],
    areas: ['Eagle Harbor', 'Carrollton Blvd', 'Rescue', 'Bartlett', 'Isle of Wight County'],
    focus:
      'Carrollton clients most often come to us for individual tax preparation, retirement planning and help organizing the books for a small business or side job. Being close by makes year-round planning easy: quarterly check-ins and mid-year reviews are a short drive away.',
    faqs: [
      {
        q: 'Where is your Carrollton office?',
        a: 'We are at 13478 Carrollton Blvd, Suite Q1, Carrollton, VA 23314. We are open Monday through Friday 10am-7pm and Saturday 10am-5pm, with Sunday appointments available.',
      },
      {
        q: 'Can I drop off my tax documents in person?',
        a: 'Yes. You are welcome to bring your documents to the office during business hours. We also offer secure online document sharing if that is easier for you.',
      },
      {
        q: 'Do you offer a free consultation?',
        a: 'Yes. Call (757) 745-7348 or send us a message and we will set up a free consultation to talk about your taxes, credit or financial goals.',
      },
    ],
  },
  {
    slug: slug('smithfield'),
    name: 'Smithfield',
    county: 'Isle of Wight County',
    geo: { latitude: 36.9824, longitude: -76.6311 },
    wikipedia: 'https://en.wikipedia.org/wiki/Smithfield,_Virginia',
    summary: 'About 15 minutes from our office, up Route 10.',
    drive: 'Smithfield is about 15 minutes from our Carrollton office.',
    intro: [
      'Smithfield residents and Main Street business owners are a short drive from our office. Whether you live near Battery Park or work along the Route 10 corridor, you can meet with us in person without crossing a bridge or fighting tunnel traffic.',
      'Smithfield has a strong small-business community, from shops and restaurants in the historic downtown to trades and family businesses. We help owners keep clean records, plan for taxes during the year and understand the numbers behind their business.',
    ],
    areas: ['Historic Downtown Smithfield', 'Main Street', 'Battery Park', 'Route 10', 'Windsor'],
    focus:
      'Smithfield clients often ask about small business tax planning, bookkeeping and business structure, as well as personal tax preparation and credit repair. Many families also use our financial planning services to plan for college costs and retirement.',
    faqs: [
      {
        q: 'Do you work with small businesses in Smithfield?',
        a: 'Yes. We help Smithfield business owners with tax preparation and planning, bookkeeping, business structure and cash flow, so tax season holds no surprises.',
      },
      {
        q: 'How far is your office from Smithfield?',
        a: 'Our office on Carrollton Blvd is about 15 minutes from downtown Smithfield. You can also work with us remotely through secure document sharing and electronic signatures.',
      },
      {
        q: 'Can you help me plan for taxes before the end of the year?',
        a: 'Yes. A mid-year or year-end review is one of the best ways to lower your tax bill. We look at income, deductions and estimated payments and suggest steps you can still take.',
      },
    ],
  },
  {
    slug: slug('suffolk'),
    name: 'Suffolk',
    geo: { latitude: 36.7282, longitude: -76.5836 },
    wikipedia: 'https://en.wikipedia.org/wiki/Suffolk,_Virginia',
    summary: 'From Harbour View to Downtown Suffolk, about 20 minutes away.',
    drive: 'North Suffolk is about 20 minutes from our office via Route 17.',
    intro: [
      'Suffolk is Virginia’s largest city by land area, and our clients there range from Harbour View professionals to families and farms further out toward Driver and Holland. Wherever you are, our Carrollton office is an easy drive up Route 17.',
      'A city that spread out means a wide range of financial situations: commuters with W-2 income, contractors and tradespeople with 1099 income, and growing households planning for the future. We help each of them file accurately and plan ahead.',
    ],
    areas: ['Harbour View', 'North Suffolk', 'Downtown Suffolk', 'Driver', 'Chuckatuck'],
    focus:
      'Suffolk clients often come to us for tax preparation, lending guidance before buying a home, and credit repair to qualify for better rates. Independent contractors in the area also rely on us for quarterly estimated taxes and deductions.',
    faqs: [
      {
        q: 'Do you serve all of Suffolk?',
        a: 'Yes. We work with clients across Suffolk, from Harbour View and North Suffolk to Downtown, Driver and Chuckatuck. Meet us at our Carrollton office or work with us remotely.',
      },
      {
        q: 'Can you help me get ready to buy a home in Suffolk?',
        a: 'Yes. Our lending solutions include loan qualification assistance and mortgage consultation, and our credit repair service can help you improve your credit before you apply.',
      },
      {
        q: 'I am a contractor paid on 1099s. Can you help?',
        a: 'Yes. We help independent contractors track deductions, calculate quarterly estimated payments and choose the right business structure.',
      },
    ],
  },
  {
    slug: slug('newport-news'),
    name: 'Newport News',
    geo: { latitude: 37.0871, longitude: -76.473 },
    wikipedia: 'https://en.wikipedia.org/wiki/Newport_News,_Virginia',
    summary: 'Just across the James River Bridge.',
    drive: 'Newport News is just across the James River Bridge, usually 15 to 25 minutes from our office.',
    intro: [
      'For many Newport News residents, our office is closer than it looks on a map: cross the James River Bridge and you are in Carrollton. Clients from Hilton Village, City Center and Denbigh make the short trip for in-person appointments.',
      'Newport News is home to shipbuilders, healthcare workers, service members and a growing number of small businesses. We help households understand overtime, bonuses and retirement plan choices, and help business owners keep their finances organized.',
    ],
    areas: ['Hilton Village', 'City Center', 'Denbigh', 'Port Warwick', 'Kiln Creek'],
    focus:
      'Newport News clients often ask us about individual tax preparation, retirement planning and investment guidance, and help with debt consolidation and credit. Small business owners come to us for bookkeeping, tax planning and financial management.',
    faqs: [
      {
        q: 'Is it easy to get to your office from Newport News?',
        a: 'Yes. Our office is on Carrollton Blvd, just across the James River Bridge from Newport News. Many clients find it closer than offices on the Peninsula.',
      },
      {
        q: 'Can you help me plan for retirement?',
        a: 'Yes. We help you set retirement goals, understand your workplace retirement plan and investments, and build a budget that supports the future you want.',
      },
      {
        q: 'Can I work with you without coming in?',
        a: 'Yes. Secure document sharing and electronic signatures let you handle most of the work remotely, and we are glad to meet in person whenever you prefer.',
      },
    ],
  },
  {
    slug: slug('hampton'),
    name: 'Hampton',
    geo: { latitude: 37.0299, longitude: -76.3452 },
    wikipedia: 'https://en.wikipedia.org/wiki/Hampton,_Virginia',
    summary: 'Phoebus to Coliseum Central, about 25 minutes away.',
    drive: 'Hampton is about 25 to 30 minutes from our office via I-664 and the James River Bridge.',
    intro: [
      'From Phoebus to Coliseum Central and Fox Hill, Hampton clients work with us for tax preparation and financial planning they can trust. Our Carrollton office is a straightforward drive, and much of the work can be done online.',
      'Hampton has a large military and civilian federal workforce around Joint Base Langley-Eustis, along with retirees and small businesses. We help families make sense of their income, plan for moves and life changes, and prepare for retirement.',
    ],
    areas: ['Phoebus', 'Downtown Hampton', 'Coliseum Central', 'Fox Hill', 'Buckroe'],
    focus:
      'Hampton clients often come to us for individual and family tax preparation, retirement and estate planning considerations, and credit repair. We also help local small businesses with bookkeeping and tax planning.',
    faqs: [
      {
        q: 'Do you work with military families in Hampton?',
        a: 'Yes. We prepare taxes for service members and their families and help with planning around moves, deployments and retirement. Let us know your situation at your free consultation.',
      },
      {
        q: 'Can you help with estate planning questions?',
        a: 'We help you understand the financial side of estate planning, such as beneficiaries, assets and tax implications, so you are ready to work with an attorney on wills and trusts.',
      },
      {
        q: 'How do I start?',
        a: 'Call (757) 745-7348 or send us a message through our contact page to schedule a free consultation, in person or remotely.',
      },
    ],
  },
  {
    slug: slug('chesapeake'),
    name: 'Chesapeake',
    geo: { latitude: 36.7682, longitude: -76.2875 },
    wikipedia: 'https://en.wikipedia.org/wiki/Chesapeake,_Virginia',
    summary: 'Greenbrier to Great Bridge, about 30 minutes away.',
    drive: 'Chesapeake is about 30 minutes from our office via I-664.',
    intro: [
      'Chesapeake families and business owners from Western Branch to Greenbrier and Great Bridge choose us for clear, personal tax and financial help. Western Branch is especially close via I-664, and everything else can be handled remotely.',
      'Chesapeake is one of the fastest-growing cities in Hampton Roads, with new homeowners, growing families and many small businesses. We help you plan for big purchases, keep your credit healthy and keep more of what you earn at tax time.',
    ],
    areas: ['Western Branch', 'Greenbrier', 'Great Bridge', 'Deep Creek', 'Hickory'],
    focus:
      'Chesapeake clients often ask for help with tax preparation, mortgage consultation and loan qualification, and budgeting for major purchases. Business owners use our small business and financial management services to plan for growth.',
    faqs: [
      {
        q: 'Do you serve clients in Chesapeake?',
        a: 'Yes. We work with clients throughout Chesapeake, including Western Branch, Greenbrier, Great Bridge and Deep Creek, in person at our Carrollton office or remotely.',
      },
      {
        q: 'Can you help me prepare for a major purchase?',
        a: 'Yes. We help you budget, review your credit and understand loan options before you buy a home, a vehicle or equipment for your business.',
      },
      {
        q: 'Do you help small businesses grow?',
        a: 'Yes. Our business advisory, formation and financial management services help Chesapeake owners understand cash flow, plan budgets and prepare for growth.',
      },
    ],
  },
  {
    slug: slug('portsmouth'),
    name: 'Portsmouth',
    geo: { latitude: 36.8354, longitude: -76.2983 },
    wikipedia: 'https://en.wikipedia.org/wiki/Portsmouth,_Virginia',
    summary: 'Olde Towne and Churchland, about 25 minutes away.',
    drive: 'Portsmouth is about 25 minutes from our office.',
    intro: [
      'Portsmouth clients from Churchland to Olde Towne work with us for tax preparation and financial guidance all year, not just in April. Churchland is a quick trip up Route 17 and I-664 to our Carrollton office.',
      'With the Norfolk Naval Shipyard and a long tradition of maritime work, many Portsmouth households have steady paychecks but busy lives. We make filing simple, find the credits and deductions you qualify for, and help you plan for what comes next.',
    ],
    areas: ['Churchland', 'Olde Towne', 'Port Norfolk', 'Cradock', 'Western Branch'],
    focus:
      'Portsmouth clients most often come to us for individual tax preparation, credit repair and debt management, and retirement planning. We also help first-time buyers get ready for a mortgage.',
    faqs: [
      {
        q: 'Do you help Portsmouth residents with credit repair?',
        a: 'Yes. We review your credit reports, dispute inaccurate items with the credit bureaus on your behalf and help you build habits that improve your credit over time.',
      },
      {
        q: 'Can you help me get out of debt?',
        a: 'Yes. We look at your balances, rates and budget and help you build a debt management plan, including whether debt consolidation makes sense for you.',
      },
      {
        q: 'Do I have to come to Carrollton?',
        a: 'No. You can meet us in person or work with us remotely using secure document sharing and electronic signatures.',
      },
    ],
  },
  {
    slug: slug('norfolk'),
    name: 'Norfolk',
    geo: { latitude: 36.8508, longitude: -76.2859 },
    wikipedia: 'https://en.wikipedia.org/wiki/Norfolk,_Virginia',
    summary: 'Ghent to Ocean View, about 35 minutes away.',
    drive: 'Norfolk is about 35 minutes from our office.',
    intro: [
      'Norfolk residents from Ghent and Downtown to Ocean View and Larchmont work with us for tax preparation, credit repair and financial planning. Many handle everything online and visit our Carrollton office only when they want to sit down in person.',
      'Home to Naval Station Norfolk, a busy port, universities and hospitals, Norfolk has many households with military pay, multiple jobs or student loans, and many small businesses and freelancers. We help each of them file correctly and plan with confidence.',
    ],
    areas: ['Ghent', 'Downtown Norfolk', 'Ocean View', 'Larchmont', 'Colonial Place'],
    focus:
      'Norfolk clients often come to us for tax preparation, tax education and planning, independent contractor taxes and credit repair. Small business owners use our bookkeeping and financial management services.',
    faqs: [
      {
        q: 'Can I work with you from Norfolk without driving to Carrollton?',
        a: 'Yes. Most of the work can be done through secure document sharing and electronic signatures, with phone or in-person meetings when you want them.',
      },
      {
        q: 'Do you help freelancers and gig workers?',
        a: 'Yes. We help independent contractors and gig workers track deductions, make quarterly estimated payments and avoid surprises at tax time.',
      },
      {
        q: 'Will you explain my taxes to me?',
        a: 'Yes. Client education is part of how we work. We explain your return and your options in plain language so you understand your finances.',
      },
    ],
  },
  {
    slug: slug('virginia-beach'),
    name: 'Virginia Beach',
    geo: { latitude: 36.8529, longitude: -75.978 },
    wikipedia: 'https://en.wikipedia.org/wiki/Virginia_Beach,_Virginia',
    summary: 'Town Center to the Oceanfront, in person or online.',
    drive: 'Virginia Beach is about 45 minutes from our office, so many clients work with us online.',
    intro: [
      'Virginia Beach is the most populous city in Virginia, and our clients there come from Town Center, Kempsville, Great Neck and the Oceanfront. Most work with us online and visit our Carrollton office for a sit-down meeting when it suits them.',
      'From military families near NAS Oceana to tourism and hospitality workers, real estate professionals and small business owners, Virginia Beach households have varied and sometimes seasonal income. We help you plan for it and file with confidence.',
    ],
    areas: ['Town Center', 'Kempsville', 'Great Neck', 'the Oceanfront', 'Princess Anne'],
    focus:
      'Virginia Beach clients often ask for help with tax preparation for variable or seasonal income, small business taxes, financial management and retirement planning.',
    faqs: [
      {
        q: 'Do you serve Virginia Beach?',
        a: 'Yes. We work with clients across Virginia Beach. Most of the work can be done remotely, and you are always welcome at our Carrollton office.',
      },
      {
        q: 'My income changes from season to season. Can you help?',
        a: 'Yes. We help you budget for uneven income, set aside money for taxes and make estimated payments so you are not caught short at tax time.',
      },
      {
        q: 'Do you help small businesses in Virginia Beach?',
        a: 'Yes. We offer small business tax preparation and planning, bookkeeping, business structure guidance and financial management.',
      },
    ],
  },
];

export const getLocation = (s: string) => {
  const loc = locations.find((l) => l.slug === s);
  if (!loc) throw new Error(`No location "${s}"`);
  return loc;
};
