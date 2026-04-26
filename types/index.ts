export interface Service {
  id: string
  shortLabel?: string
  title: string
  description: string
  icon: string
  href?: string
  hint?: string
}

export interface PricingPlan {
  id: string
  name: string
  tagline: string
  amount: string
  period: string
  features: string[]
  cta: string
  featured?: boolean
  badge?: string
  customSize?: boolean
  href?: string
}

export interface PricingData {
  turnitin: PricingPlan[]
  drillbit: PricingPlan[]
}

export interface IndustryTab {
  id: string
  shortLabel: string
  title: string
  description: string[]
  label: string
  value: string
  stat: string
  tags: string[]
}

export interface PricingFaqItem {
  question: string
  answer: string
}

export interface Testimonial {
  id: string
  quote: string
  name: string
  initials: string
  role: string
  rating: number
  avatar?: string
}

export interface FAQItem {
  id: string
  question: string
  answer: string
}

export interface Persona {
  id: string
  shortLabel?: string
  title: string
  description: string
  icon: string
  popularPlan: string
  metricLabel: string
  metric: string
  tags: string[]
  label?: string
  value?: string
  stat?: string
}

export interface Stat {
  value: string
  label: string
  icon?: string
}
