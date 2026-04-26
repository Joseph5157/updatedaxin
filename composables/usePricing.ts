import type { IndustryTab, PricingData, PricingFaqItem, PricingPlan } from '~/types'
import { toWhatsAppUrl } from '~/lib/utils'

const sharedFeatures = [
  'AI + plagiarism review',
  'Private processing workflow',
  'No unnecessary retention',
  'Fast delivery'
]

const turnitin: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    tagline: '1 file - try it once',
    amount: '99',
    period: 'per credit - unused credits stay available',
    features: [...sharedFeatures],
    cta: 'Buy Now',
    href: toWhatsAppUrl('Hi PlagExpert, I want the Basic plan for 1 file.')
  },
  {
    id: 'standard',
    name: 'Standard',
    tagline: '5 files - save 19%',
    amount: '399',
    period: 'per credit - unused credits stay available',
    features: [...sharedFeatures],
    cta: 'Buy Now',
    href: toWhatsAppUrl('Hi PlagExpert, I want the Standard plan for 5 files.')
  },
  {
    id: 'student',
    name: 'Student',
    tagline: '15 files - full thesis cycle',
    amount: '1,149',
    period: 'per credit - unused credits stay available',
    features: [...sharedFeatures, 'Priority WhatsApp support', 'Express delivery add-on'],
    cta: 'Buy Now',
    featured: true,
    badge: 'Most Popular',
    href: toWhatsAppUrl('Hi PlagExpert, I want the Student plan for 15 files.')
  },
  {
    id: 'department',
    name: 'Department',
    tagline: 'For institutions',
    amount: '2,949',
    period: 'per credit - unused credits stay available',
    features: [...sharedFeatures, 'Dedicated support line'],
    cta: 'Buy Now',
    href: toWhatsAppUrl('Hi PlagExpert, I want the Department plan.')
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: '50+ files - institutions',
    amount: 'Custom',
    period: 'Volume pricing - custom SLA',
    features: ['Dedicated account manager', 'Custom API integrations', 'SLA guarantee', 'Department invoicing'],
    cta: 'Contact Sales',
    customSize: true,
    href: toWhatsAppUrl('Hi PlagExpert, I need enterprise pricing for 50+ files.')
  }
]

const drillbit = turnitin.map(plan => ({
  ...plan,
  id: `drillbit-${plan.id}`,
  href: toWhatsAppUrl(`Hi PlagExpert, I want the Drillbit ${plan.name} plan.`),
  amount:
    plan.amount === '99'
      ? '200'
      : plan.amount === '399'
        ? '450'
        : plan.amount === '1,149'
          ? '1,275'
          : plan.amount,
  features:
    plan.id === 'enterprise'
      ? ['Unlimited scan packages', 'API integration support', 'Dedicated account manager', 'Custom SLA']
      : plan.id === 'basic'
        ? ['Drillbit AI + plagiarism review', 'UGC-focused', 'Private processing workflow', 'Fast delivery']
        : plan.id === 'standard'
          ? ['5 Drillbit scans', 'Unused credits stay available', 'Priority processing', 'Full AI + plagiarism review']
          : plan.id === 'student'
            ? ['All Drillbit features', 'UGC + regional languages', 'Priority WhatsApp', 'Unused credits stay available']
            : plan.features,
  tagline:
    plan.id === 'basic'
      ? 'One-time check'
      : plan.id === 'standard'
        ? 'For multiple drafts'
        : plan.id === 'student'
          ? 'Complete research cycle'
          : plan.id === 'department'
            ? 'For institutions'
            : 'Volume pricing'
})) as PricingPlan[]

const pricingCards: PricingData = {
  turnitin,
  drillbit
}

const industryTabs: IndustryTab[] = [
  {
    id: 'phd',
    shortLabel: 'PhD Scholars',
    title: 'PhD scholars & research fellows',
    description: [
      'PhD submissions demand confidence. Our privacy-focused Turnitin checks help you review your final thesis scan before submission, without overpromising outcomes.',
      'Popular plan: Student (15 files) - covers pre-submission, revision, and final submission rounds.'
    ],
    label: 'PhD usage pattern',
    value: '15 files',
    stat: 'Average PhD scholar uses 8-12 scans across drafts. Student plan covers the full journey with 3 spare credits.',
    tags: ['Private workflow', 'Unused credits stay available']
  },
  {
    id: 'pg',
    shortLabel: 'PG Students',
    title: "PG & master's students",
    description: [
      'Dissertation deadlines are stressful enough. Get your similarity report the same day and review it before uploading to your university portal.',
      'Popular plan: Standard (5 files) - enough for draft + final submission with a spare.'
    ],
    label: 'Delivery time',
    value: '30 min',
    stat: 'We aim for fast turnaround so you can review your report before submission deadlines.',
    tags: ['Same day', '24/7 support']
  },
  {
    id: 'faculty',
    shortLabel: 'Faculty',
    title: 'Faculty, supervisors & HODs',
    description: [
      'Check student submissions before they reach the university portal. Identify high-similarity papers early and guide rewrites. Department plans available with bulk credits and a dedicated support line.',
      'Popular plan: Department (30 files) or Enterprise for ongoing use.'
    ],
    label: 'Dept. avg savings',
    value: '5K+',
    stat: 'Departments buying 30-file plans vs individual checks save 5,000+ per academic year on average.',
    tags: ['Bulk credits', 'Invoice available']
  },
  {
    id: 'journal',
    shortLabel: 'Journal authors',
    title: 'Journal & conference authors',
    description: [
      'Scopus and UGC-CARE journals often expect low similarity. Check your paper before submission with a report that helps you spot issues early.',
      'Popular bundle: Turnitin Check + Reference Formatting for full pre-submission readiness.'
    ],
    label: 'Acceptance threshold',
    value: '<10%',
    stat: 'Many journals review similarity closely. Our report helps you understand where your paper may need revision.',
    tags: ['Scopus', 'UGC-CARE']
  },
  {
    id: 'dept',
    shortLabel: 'Departments',
    title: 'Departments & institutions',
    description: [
      'Manage plagiarism checks across your entire department with a single enterprise account. Custom pricing, department invoicing, dedicated account manager, and API access for automated workflows.',
      'Contact us for a custom quote tailored to your submission volume and budget.'
    ],
    label: 'Departments served',
    value: '50+',
    stat: 'Research departments, PhD programme offices, and institutional research cells across India.',
    tags: ['Custom API', 'Invoiced billing']
  }
]

const faqItems: PricingFaqItem[] = [
  {
    question: 'Do you store my document in a database?',
    answer: 'No. We use a privacy-focused processing workflow and do not keep files longer than needed to generate the report.'
  },
  {
    question: 'How fast will I receive my report?',
    answer: 'Most reports are delivered within 10-30 minutes. We operate 24/7 including weekends, but timing can vary based on queue and file size.'
  },
  {
    question: 'Will this show up when my professor checks it?',
    answer: "We cannot guarantee a specific outcome in your institution's system. The goal is to help you review the similarity report before submission."
  },
  {
    question: 'What is the difference between Turnitin and Drillbit?',
    answer: 'Turnitin and Drillbit serve different institutional workflows. We support both so you can choose the report that best matches your university or journal requirements.'
  },
  {
    question: 'Is AI detection included in all plans?',
    answer: 'Yes. All plans include AI detection identifying content from GPT-4, Claude, Gemini, and others.'
  },
  {
    question: 'How do I submit my file?',
    answer: "After payment via WhatsApp, you'll receive dashboard access details. Upload your document there and we'll send the report by email as soon as it's ready."
  }
]

export function usePricing() {
  return {
    pricingCards,
    industryTabs,
    faqItems
  }
}
