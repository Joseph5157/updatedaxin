<script setup lang="ts">
const testimonials = [
  {
    quote: "The process was fast and easy to follow. I appreciated the privacy-focused workflow and the clear report before submission. Received the Turnitin PDF in under 20 minutes — well within my deadline.",
    name: 'Dr. Anjali M.',
    role: 'Research Scholar, New Delhi',
    initials: 'AM',
    rating: 5
  },
  {
    quote: "Used PlagExpert for my PhD final submission check. The report matched exactly what I needed and the support was responsive on WhatsApp even on a Sunday evening.",
    name: 'Rakesh S.',
    role: 'PhD Candidate, Computer Science',
    initials: 'RS',
    rating: 5
  },
  {
    quote: "Our department now runs all student dissertations through PlagExpert before the portal upload. The Drillbit results are accurate and the bulk pricing is genuinely fair.",
    name: 'Prof. Meera K.',
    role: 'HOD Research Cell, Pune University',
    initials: 'MK',
    rating: 5
  },
  {
    quote: "Submitting to a Scopus journal with a tight similarity threshold. PlagExpert's pre-check helped me catch a self-citation issue before the official review. Worth every rupee.",
    name: 'Dr. Suresh V.',
    role: 'Journal Author & Researcher, Chennai',
    initials: 'SV',
    rating: 5
  }
] as const

const universities = [
  'IIT Delhi', 'IIT Bombay', 'AIIMS', 'Jadavpur University',
  'Anna University', 'Osmania University', 'Savitribai Phule Pune Univ.', 'BHU',
  'JNU', 'Delhi University', 'Manipal', 'VIT', 'SRM University', 'BITS Pilani'
] as const

const current = ref(0)
let autoTimer: ReturnType<typeof setInterval> | null = null

const startAuto = () => {
  stopAuto()
  autoTimer = setInterval(() => {
    current.value = (current.value + 1) % testimonials.length
  }, 5500)
}

const stopAuto = () => {
  if (autoTimer) {
    clearInterval(autoTimer)
    autoTimer = null
  }
}

const go = (idx: number) => {
  current.value = idx
  startAuto()
}

const next = () => go((current.value + 1) % testimonials.length)
const prev = () => go((current.value - 1 + testimonials.length) % testimonials.length)

onMounted(startAuto)
onUnmounted(stopAuto)
</script>

<template>
  <UPageSection
    id="testimonials"
    headline="TESTIMONIALS"
    title="Trusted by researchers who need clarity"
    description="Real feedback from students, scholars, and faculty who reviewed their reports before submission."
    class="sec-blush"
  >
    <!-- Testimonial carousel -->
    <div
      class="mx-auto max-w-3xl"
      v-motion
      :initial="{ opacity: 0, y: 28 }"
      :visible-once="{ opacity: 1, y: 0, transition: { duration: 650, ease: [0.16, 1, 0.3, 1] } }"
    >
      <div class="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-white/90 shadow-[0_10px_40px_rgba(15,33,55,0.08)] dark:border-slate-800 dark:bg-slate-900/90">
        <!-- Slides -->
        <div
          class="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          :style="{ transform: `translateX(-${current * 100}%)` }"
        >
          <div
            v-for="t in testimonials"
            :key="t.name"
            class="w-full flex-shrink-0 p-8 sm:p-10"
          >
            <!-- Stars -->
            <div class="mb-5 flex gap-1 text-amber-400">
              <AppIcon v-for="n in t.rating" :key="n" name="star" class="h-5 w-5 fill-amber-400 stroke-amber-400" />
            </div>
            <p class="text-xl leading-8 tracking-tight text-[var(--text)] sm:text-2xl dark:text-white">
              "{{ t.quote }}"
            </p>
            <footer class="mt-8 flex items-center gap-4">
              <div class="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-[var(--accent-t)] text-sm font-bold text-[var(--accent-d)] dark:bg-slate-800 dark:text-emerald-400">
                {{ t.initials }}
              </div>
              <div>
                <div class="font-semibold text-[var(--text)] dark:text-white">{{ t.name }}</div>
                <div class="text-sm text-[var(--text-3)] dark:text-slate-400">{{ t.role }}</div>
              </div>
            </footer>
          </div>
        </div>

        <!-- Prev / Next -->
        <button
          class="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-white/90 text-[var(--text-2)] shadow-md transition duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          aria-label="Previous testimonial"
          @click="prev"
        >
          <AppIcon name="chevron-left" class="h-4 w-4" />
        </button>
        <button
          class="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-white/90 text-[var(--text-2)] shadow-md transition duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          aria-label="Next testimonial"
          @click="next"
        >
          <AppIcon name="chevron-right" class="h-4 w-4" />
        </button>
      </div>

      <!-- Dot indicators -->
      <div class="mt-5 flex justify-center gap-2">
        <button
          v-for="(_, i) in testimonials"
          :key="i"
          class="h-2 rounded-full transition-all duration-300"
          :class="i === current ? 'w-6 bg-[var(--accent)]' : 'w-2 bg-[var(--border-2)] hover:bg-[var(--accent-t2)]'"
          :aria-label="`Go to testimonial ${i + 1}`"
          @click="go(i)"
        />
      </div>
    </div>

    <!-- University name marquee -->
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
        <!-- Fade edges -->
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
