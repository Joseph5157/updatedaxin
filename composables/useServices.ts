export type ServiceCard = {
  id: string
  icon: 'search' | 'bar-chart-2' | 'sparkles' | 'pen-line' | 'book-open' | 'clipboard-check'
  title: string
  description: string
}

export function useServices() {
  const services: ServiceCard[] = [
    {
      id: 'turnitin',
      icon: 'search',
      title: 'Turnitin Similarity Check',
      description:
        'Generate a Turnitin-oriented similarity report that mirrors common university checks while keeping document handling private.'
    },
    {
      id: 'drillbit',
      icon: 'bar-chart-2',
      title: 'Drillbit Analysis',
      description:
        'Get a Drillbit-focused report for Indian universities, regional-language research, and UGC-oriented submission workflows.'
    },
    {
      id: 'ai',
      icon: 'sparkles',
      title: 'AI Content Detection',
      description:
        'Review likely AI-generated content from models such as GPT-4, Claude, Gemini, and others before submission.'
    },
    {
      id: 'para',
      icon: 'pen-line',
      title: 'Expert Paraphrasing',
      description:
        'Manual rewriting by academic editors to reduce similarity while preserving meaning, tone, and argument.'
    },
    {
      id: 'ref',
      icon: 'book-open',
      title: 'Reference Formatting',
      description:
        'APA, MLA, IEEE, Chicago, and Harvard citation cleanup for papers that need publication-ready references.'
    },
    {
      id: 'journal',
      icon: 'clipboard-check',
      title: 'Journal Submission Ready',
      description:
        'Pre-submission checks for Scopus, UGC-CARE, Web of Science, and other journal workflows.'
    }
  ]

  return { services }
}
