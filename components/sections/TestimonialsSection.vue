<script setup lang="ts">
import UPageSection from '~/components/ui/UPageSection.vue'

type Testimonial = {
  quote: string
  name: string
  role: string
  initials: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    quote:
      'The process was fast and easy to follow. I appreciated the privacy-focused workflow and the clear report before submission.',
    name: 'Dr. Anjali M.',
    role: 'Research Scholar, New Delhi',
    initials: 'AM',
    rating: 5
  },
  {
    quote:
      'Used PlagExpert for my PhD final submission check. The report matched exactly what I needed and the support was responsive on WhatsApp even on a Sunday evening.',
    name: 'Rakesh S.',
    role: 'PhD Candidate, Computer Science',
    initials: 'RS',
    rating: 5
  },
  {
    quote:
      'Our department now runs all student dissertations through PlagExpert before the portal upload. The Drillbit results are accurate and the bulk pricing is genuinely fair.',
    name: 'Prof. Meera K.',
    role: 'HOD Research Cell, Pune University',
    initials: 'MK',
    rating: 5
  },
  {
    quote:
      "Submitting to a Scopus journal with a tight similarity threshold. PlagExpert's pre-check helped me catch a self-citation issue before the official review.",
    name: 'Dr. Suresh V.',
    role: 'Journal Author & Researcher, Chennai',
    initials: 'SV',
    rating: 5
  }
]

const carouselItems = testimonials.map((testimonial) => ({
  ...testimonial,
  class: 'basis-full px-2 md:basis-1/2 lg:basis-1/3'
}))

const universities = [
  'IIT Delhi',
  'IIT Bombay',
  'AIIMS',
  'Jadavpur University',
  'Anna University',
  'Osmania University',
  'Savitribai Phule Pune Univ.',
  'BHU',
  'JNU',
  'Delhi University',
  'Manipal',
  'VIT',
  'SRM University',
  'BITS Pilani'
] as const

const carousel = ref<any>(null)
const selectedIndex = ref(0)

const goTo = (index: number) => {
  carousel.value?.emblaApi?.value?.scrollTo(index)
}

const onSelect = (index: number) => {
  selectedIndex.value = index
}
</script>

<template>
  <UPageSection
    id="testimonials"
    headline="TESTIMONIALS"
    title="Trusted by researchers who need clarity"
    description="Real feedback from students, scholars, and faculty who reviewed their reports before submission."
    class="sec-blush"
  >
    <div
      class="mx-auto max-w-6xl"
      v-motion
      :initial="{ opacity: 0, y: 28 }"
      :visible-once="{ opacity: 1, y: 0, transition: { duration: 650, ease: [0.16, 1, 0.3, 1] } }"
    >
      <div class="rounded-[2rem] border border-[var(--border)] bg-white/90 p-4 shadow-[0_16px_40px_rgba(15,33,55,0.08)] dark:border-slate-800 dark:bg-slate-900/90 sm:p-5">
        <UCarousel
          ref="carousel"
          :items="carouselItems"
          :loop="true"
          :slides-to-scroll="1"
          :autoplay="{ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true }"
          :class="['overflow-hidden']"
          @select="onSelect"
        >
          <template #default="{ item }">
            <article class="flex h-full min-h-[18rem] flex-col justify-between rounded-[1.5rem] border border-[var(--border)] bg-gradient-to-br from-white to-[var(--accent-t)]/50 p-6 shadow-[0_10px_28px_rgba(15,33,55,0.05)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(15,33,55,0.1)] dark:border-slate-800 dark:from-slate-900 dark:to-slate-950/80 sm:p-7">
              <div>
                <div class="mb-5 flex items-center gap-1 text-amber-400">
                  <AppIcon
                    v-for="n in item.rating"
                    :key="n"
                    name="star"
                    class="h-4 w-4 fill-current stroke-current"
                  />
                </div>

                <div class="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent-t)] text-[var(--accent)] shadow-[0_8px_18px_rgba(37,99,235,0.14)]">
                  <AppIcon name="message-circle" class="h-5 w-5" />
                </div>

                <p class="text-lg leading-8 tracking-tight text-[var(--text)] sm:text-xl dark:text-white">
                  "{{ item.quote }}"
                </p>
              </div>

              <footer class="mt-8 flex items-center gap-4">
                <div class="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-[var(--accent)] text-sm font-bold text-white shadow-[0_10px_22px_rgba(37,99,235,0.24)]">
                  {{ item.initials }}
                </div>
                <div>
                  <div class="font-semibold text-[var(--text)] dark:text-white">
                    {{ item.name }}
                  </div>
                  <div class="text-sm text-[var(--text-3)] dark:text-slate-400">
                    {{ item.role }}
                  </div>
                </div>
              </footer>
            </article>
          </template>
        </UCarousel>

        <div class="mt-5 flex justify-center gap-2">
          <button
            v-for="(_, index) in testimonials"
            :key="index"
            type="button"
            class="h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950"
            :class="index === selectedIndex ? 'w-7 bg-[var(--accent)]' : 'w-2 bg-[var(--border-2)] hover:bg-[var(--accent-t2)]'"
            :aria-label="`Go to testimonial ${index + 1}`"
            :aria-pressed="index === selectedIndex"
            @click="goTo(index)"
          />
        </div>
      </div>
    </div>

    <div
      class="mt-10"
      v-motion
      :initial="{ opacity: 0, y: 20 }"
      :visible-once="{ opacity: 1, y: 0, transition: { duration: 600, delay: 200, ease: [0.16, 1, 0.3, 1] } }"
    >
      <p class="mb-4 text-center text-xs font-semibold tracking-[0.14em] text-[var(--text-3)] uppercase dark:text-slate-500">
        Used by researchers at 50+ institutions across India
      </p>
      <div class="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-white/60 py-3 dark:border-slate-800 dark:bg-slate-900/60">
        <div class="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white/80 to-transparent dark:from-slate-950/80" />
        <div class="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white/80 to-transparent dark:from-slate-950/80" />

        <div class="uni-marquee flex w-max gap-3">
          <span
            v-for="uni in [...universities, ...universities]"
            :key="uni"
            class="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white px-4 py-1.5 text-xs font-semibold text-[var(--text-2)] shadow-[0_2px_8px_rgba(15,33,55,0.04)] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            {{ uni }}
          </span>
        </div>
      </div>
    </div>
  </UPageSection>
</template>
