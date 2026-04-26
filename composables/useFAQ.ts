import type { FAQItem } from '~/types'

const faqItems = ref<FAQItem[]>([
  {
    id: 'store',
    question: 'Do you store my document in a database?',
    answer: 'No. We process your document only to generate the report, then remove it according to our retention policy.'
  },
  {
    id: 'delivery',
    question: 'How fast will I receive my report?',
    answer: 'Average delivery time is 30 minutes. During peak hours, it may take up to 2 hours. Priority plans get express delivery.'
  },
  {
    id: 'professor',
    question: 'Will this show up when my professor checks it?',
    answer: 'No. We use private workflows that do not submit to shared databases. The report is for your review only.'
  },
  {
    id: 'difference',
    question: 'What is the difference between Turnitin and Drillbit?',
    answer: 'Turnitin is the global standard used by most universities. Drillbit is optimized for Indian academic workflows, regional languages, and UGC requirements.'
  },
  {
    id: 'ai',
    question: 'Is AI detection included in all plans?',
    answer: 'Yes. Every plan includes AI content detection alongside plagiarism review at no extra cost.'
  },
  {
    id: 'submit',
    question: 'How do I submit my file?',
    answer: 'After payment, you receive secure dashboard credentials. Upload your file there, and our system processes it immediately.'
  }
])

export const useFAQ = () => faqItems
