import type { Service } from '~/types'
import { toWhatsAppUrl } from '~/lib/utils'

const services = ref<Service[]>([
  {
    id: 'turnitin',
    shortLabel: 'Turnitin core',
    icon: 'i-lucide-file-search',
    title: 'Turnitin Similarity Check',
    description: 'Turnitin-oriented similarity review for thesis, dissertations, and journal drafts.',
    hint: 'Used by 70% of our clients',
    href: '#pricing'
  },
  {
    id: 'drillbit',
    shortLabel: 'UGC workflow',
    icon: 'i-lucide-scan',
    title: 'Drillbit Analysis',
    description: 'Drillbit-focused report flow for Indian university and UGC-heavy workflows.',
    hint: 'Built for Indian university portals',
    href: '#pricing'
  },
  {
    id: 'ai-detection',
    shortLabel: 'AI scan',
    icon: 'i-lucide-bot',
    title: 'AI Content Detection',
    description: 'Flag likely AI-generated passages before you submit your document.',
    hint: 'Supports GPT-4, Claude, Gemini',
    href: '#pricing'
  },
  {
    id: 'paraphrasing',
    shortLabel: 'Rewrite help',
    icon: 'i-lucide-pen-tool',
    title: 'Paraphrasing Support',
    description: 'Manual rewrite support to help reduce similarity while keeping the intent intact.',
    hint: 'Human editors, not automation',
    href: '#pricing'
  },
  {
    id: 'references',
    shortLabel: 'Citations',
    icon: 'i-lucide-book-open',
    title: 'Reference Formatting',
    description: 'Clean up APA, MLA, IEEE, and Harvard references before submission.',
    hint: 'APA 7, MLA 9, IEEE, Harvard',
    href: '#pricing'
  },
  {
    id: 'journal',
    shortLabel: 'Journal ready',
    icon: 'i-lucide-globe',
    title: 'Journal Submission',
    description: 'Submission-readiness checks for Scopus, UGC-CARE, and other journal workflows.',
    hint: 'Scopus, UGC-CARE, Web of Science',
    href: '#pricing'
  }
])

export const useServices = () => {
  const whatsappHref = (message: string, phone?: string) => toWhatsAppUrl(message, phone)

  return {
    services,
    whatsappHref
  }
}
