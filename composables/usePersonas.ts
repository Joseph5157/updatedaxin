import type { Persona } from '~/types'

const personas = ref<Persona[]>([
  {
    id: 'phd',
    shortLabel: 'PhD scholars',
    icon: 'i-lucide-graduation-cap',
    title: 'PhD Scholars',
    description: 'Get a final thesis check before you submit. The process is private and built for multi-draft research work.',
    popularPlan: 'Student',
    metricLabel: 'Typical usage',
    metric: '15 files',
    tags: ['Drafts', 'Thesis', 'Submission'],
    label: 'PhD usage pattern',
    value: '15 files',
    stat: 'Average PhD scholar uses 8-12 scans across drafts.'
  },
  {
    id: 'pg',
    shortLabel: 'PG students',
    icon: 'i-lucide-book-marked',
    title: 'PG Students',
    description: 'Dissertation deadlines are stressful enough. Review your report the same day and submit with confidence.',
    popularPlan: 'Standard',
    metricLabel: 'Delivery',
    metric: '30 min',
    tags: ['Same day', '24/7', 'UPI'],
    label: 'Delivery time',
    value: '30 min',
    stat: 'Same-day turnaround for most submissions.'
  },
  {
    id: 'faculty',
    shortLabel: 'Faculty',
    icon: 'i-lucide-users',
    title: 'Faculty',
    description: 'Check student submissions before they enter the university portal and guide revisions early.',
    popularPlan: 'Department',
    metricLabel: 'Savings',
    metric: 'Rs.5,000+',
    tags: ['Bulk credits', 'Invoice', 'Team review'],
    label: 'Dept. avg savings',
    value: '5K+',
    stat: 'Departments save by buying credits in bulk.'
  },
  {
    id: 'journal',
    shortLabel: 'Journal authors',
    icon: 'i-lucide-file-text',
    title: 'Journal Authors',
    description: 'Check journal submissions before sending them to Scopus, UGC-CARE, or other publications.',
    popularPlan: 'Turnitin + References',
    metricLabel: 'Target',
    metric: '<10%',
    tags: ['Scopus', 'UGC-CARE', 'References'],
    label: 'Acceptance threshold',
    value: '<10%',
    stat: 'Use the report to find where revision is still needed.'
  },
  {
    id: 'departments',
    shortLabel: 'Departments',
    icon: 'i-lucide-building-2',
    title: 'Departments',
    description: 'Manage plagiarism checks across an entire department with a single account and predictable billing.',
    popularPlan: 'Enterprise',
    metricLabel: 'Scale',
    metric: '50+ seats',
    tags: ['Custom API', 'Billing', 'SLA'],
    label: 'Departments served',
    value: '50+',
    stat: 'Research departments, programme offices, and institutional cells.'
  }
])

export const usePersonas = () => personas
