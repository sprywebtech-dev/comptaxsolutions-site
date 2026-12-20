/**
 * FAQs per service page (keyed by slug). Rendered by src/components/sections/Faq.astro and turned into
 * FAQPage schema from the same data. Answers may contain simple HTML (links, <strong>).
 * New content (not on the original site): keep it general and true; no prices or guarantees.
 */
import type { Faq } from '../lib/schema';

const consult =
  'Call <a href="tel:757-745-7348">(757) 745-7348</a> or <a href="/contact-us/">send us a message</a> to schedule a free consultation at our Carrollton office.';

export const serviceFaqs: Record<string, Faq[]> = {
  'financial-planning': [
    {
      q: 'What does a financial plan from Comptax Solutions cover?',
      a: 'We look at your whole picture: retirement goals, investments, education savings, estate planning considerations and your day-to-day budget. You leave with clear goals and practical steps to reach them.',
    },
    {
      q: 'When should I start planning for retirement?',
      a: 'As early as you can. Time is the biggest advantage in retirement saving, but it is never too late to build a plan. We help people at every stage, from a first job to the years just before retirement.',
    },
    {
      q: 'Can you help me save for my children’s education?',
      a: 'Yes. We explain options such as 529 college plans, education savings accounts, custodial accounts and education tax credits, and help you balance education savings with your own retirement.',
    },
    {
      q: 'How do I get started?',
      a: consult,
    },
  ],
  'tax-preparation': [
    {
      q: 'Who do you prepare taxes for?',
      a: 'Individuals, families, independent contractors and small businesses in Carrollton, Smithfield and across Hampton Roads, Virginia.',
    },
    {
      q: 'What should I bring to my tax appointment?',
      a: 'Bring a photo ID, Social Security numbers for everyone on the return, your W-2s and 1099s, last year’s return, and records of deductible expenses such as mortgage interest, childcare, charitable gifts or business costs. We will tell you if anything else is needed.',
    },
    {
      q: 'Can you help if I have a problem with the IRS?',
      a: 'Yes. We offer IRS representation and tax resolution services, and we will explain your options in plain language.',
    },
    {
      q: 'Do you help with tax planning, not just filing?',
      a: 'Yes. Planning during the year is how you lower your tax bill. We look at deductions, credits, withholding and estimated payments so there are fewer surprises at tax time.',
    },
    {
      q: 'How do I schedule tax preparation?',
      a: consult,
    },
  ],
  'lending-solutions': [
    {
      q: 'What kinds of lending help do you offer?',
      a: 'We help with loan qualification, mortgage consultation, small business loan guidance, debt consolidation and planning for major purchases.',
    },
    {
      q: 'Can you help me qualify for a loan?',
      a: 'We review your income, credit and debts, explain what lenders look for, and help you prepare the documents and steps that put you in the best position to qualify.',
    },
    {
      q: 'Is debt consolidation right for me?',
      a: 'It depends on your interest rates, balances and budget. We walk through the numbers with you so you can decide whether consolidating will actually save you money.',
    },
    {
      q: 'How do I get started?',
      a: consult,
    },
  ],
  'financial-management': [
    {
      q: 'What is included in financial management?',
      a: 'End-to-end oversight of your finances: budgeting and forecasting, cash flow management, performance insights and risk assessment, so you always know where you stand.',
    },
    {
      q: 'Is financial management only for businesses?',
      a: 'No. We work with small businesses and with households that want a clear, organized view of their money and a plan for the future.',
    },
    {
      q: 'How can better cash flow management help my business?',
      a: 'Knowing when money comes in and goes out helps you pay bills on time, plan for slow seasons and make confident decisions about growth.',
    },
    {
      q: 'How do I get started?',
      a: consult,
    },
  ],
  'small-business': [
    {
      q: 'What services do you offer small businesses?',
      a: 'Business tax preparation and planning, business advisory services, formation and growth strategies, financial management and lending guidance.',
    },
    {
      q: 'Can you help me choose a business structure?',
      a: 'Yes. We explain how a sole proprietorship, LLC or corporation affects your taxes and paperwork, and help you choose the structure that fits your goals.',
    },
    {
      q: 'Do you work with new businesses?',
      a: 'Yes. We help new owners set up good records from day one, understand their tax obligations and plan for growth.',
    },
    {
      q: 'How do I get started?',
      a: consult,
    },
  ],
  'credit-repair': [
    {
      q: 'How does credit repair work?',
      a: 'We review your credit reports, identify inaccurate or outdated items, and work directly with the credit bureaus on your behalf to dispute them. We also help you build habits that strengthen your credit over time.',
    },
    {
      q: 'How long does credit repair take?',
      a: 'Every credit history is different. Some disputes are resolved in weeks, while rebuilding a strong credit profile takes longer. We keep you informed at every step.',
    },
    {
      q: 'Will you teach me how to keep my credit healthy?',
      a: 'Yes. Credit education and monitoring are part of our service, so you understand what affects your score and how to protect it.',
    },
    {
      q: 'How do I get started?',
      a: consult,
    },
  ],
  'door-dash-taxpayer': [
    {
      q: 'Do you help DoorDash, Uber and other gig workers with taxes?',
      a: 'Yes. We work with rideshare and delivery drivers, freelancers and other independent contractors who are paid on 1099s.',
    },
    {
      q: 'What can independent contractors deduct?',
      a: 'Common deductions include business mileage or vehicle expenses, phone and internet use for work, supplies and equipment, and a share of self-employment tax. We help you find every deduction you qualify for and keep the records to support it.',
    },
    {
      q: 'Do I need to make quarterly estimated tax payments?',
      a: 'Usually, yes, because no taxes are withheld from contractor pay. We calculate your estimated payments so you avoid penalties and a large bill at tax time. Our article <a href="/independent-contractor-tax-tips-maximize-your-deductions/">Independent Contractor Tax Tips</a> has more detail.',
    },
    {
      q: 'How do I get started?',
      a: consult,
    },
  ],
  'independent-taxpayer': [
    {
      q: 'What services do you offer individual taxpayers?',
      a: 'Tax preparation, credit repair, financial planning and lending solutions, all under one roof.',
    },
    {
      q: 'Can you help me with more than my tax return?',
      a: 'Yes. Many clients come to us for their taxes and also get help rebuilding credit, planning for retirement or preparing for a major purchase.',
    },
    {
      q: 'Do I need to come to the office?',
      a: 'You are welcome to meet with us in person at our Carrollton office. We also offer secure document sharing and electronic signatures, so much of the work can be done remotely.',
    },
    {
      q: 'How do I get started?',
      a: consult,
    },
  ],
};
