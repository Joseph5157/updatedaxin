import type { Testimonial } from '~/types'

const testimonials = ref<Testimonial[]>([
  {
    id: 'anjali',
    quote: 'The process was fast and easy to follow. I appreciated the privacy-focused workflow and the clear report before submission.',
    name: 'Dr. Anjali M.',
    role: 'Research Scholar, New Delhi',
    initials: 'AM',
    rating: 5
  },
  {
    id: 'rohit',
    quote: 'I needed a same-day review for my dissertation. The report was clear, and the support team explained each step without overpromising anything.',
    name: 'Rohit S.',
    role: 'M.A. Student, Bengaluru',
    initials: 'RS',
    rating: 5
  },
  {
    id: 'meera',
    quote: 'Our department needed a private workflow for multiple papers. The turnaround was consistent and the reporting format was easy for faculty to review.',
    name: 'Prof. Meera K.',
    role: 'Faculty Lead, Pune',
    initials: 'MK',
    rating: 5
  }
])

export const useTestimonials = () => testimonials
