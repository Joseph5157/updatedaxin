<script setup lang="ts">
import UPageSection from '~/components/ui/UPageSection.vue'

const stats = [
  {
    value: 10000,
    suffix: '+',
    label: 'Happy clients',
    icon: 'users',
    decimals: 0
  },
  {
    value: 4.9,
    suffix: '/5',
    label: 'Average rating',
    icon: 'star',
    decimals: 1
  },
  {
    value: 47,
    suffix: '',
    label: 'Reports delivered in last 30 min',
    icon: 'zap',
    decimals: 0
  },
  {
    value: 100,
    suffix: '%',
    label: 'Confidential',
    icon: 'shield-check',
    decimals: 0
  }
] as const

const badges = [
  'UGC-CARE',
  'Scopus',
  'Web of Science',
  'Turnitin',
  'Drillbit',
  'APA 7',
  'MLA 9',
  'IEEE'
] as const
</script>

<template>
  <UPageSection
    id="trust-signals"
    headline="PROOF"
    title="Real-time signals that reduce hesitation"
    description="A live view of the volume, confidence, and privacy expectations that matter right before checkout."
    class="sec-warm"
  >
    <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <UCard
        v-for="(stat, i) in stats"
        :key="stat.label"
        v-motion
        :initial="{ opacity: 0, y: 28 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 600, delay: i * 90, ease: [0.16, 1, 0.3, 1] } }"
        class="group border border-[var(--border)] bg-white/90 shadow-[0_10px_30px_rgba(15,33,55,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(15,33,55,0.12)] dark:border-slate-800 dark:bg-slate-900/90"
      >
        <div class="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-t)] text-[var(--accent-d)] transition duration-300 group-hover:scale-105 dark:bg-slate-800 dark:text-[var(--accent)]">
          <AppIcon :name="stat.icon" />
        </div>
        <div class="text-3xl font-bold tracking-tight text-[var(--text)] dark:text-white">
          <CountUpNumber :end="stat.value" :suffix="stat.suffix" :decimals="stat.decimals" />
        </div>
        <div class="mt-1 text-sm text-[var(--text-3)] dark:text-slate-400">
          {{ stat.label }}
        </div>
      </UCard>
    </div>

    <div class="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
      <UCard class="overflow-hidden border border-[var(--border)] bg-white/90 shadow-[0_10px_30px_rgba(15,33,55,0.05)] dark:border-slate-800 dark:bg-slate-900/90">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <span class="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-t)] text-[var(--accent-d)] dark:bg-slate-800 dark:text-[var(--accent)]">
              <span class="absolute inset-0 animate-ping rounded-full bg-[var(--accent)]/20" />
              <AppIcon name="clock" />
            </span>
            <div>
              <div class="text-sm font-semibold text-[var(--text)] dark:text-white">
                Reports delivered in the last 30 minutes: <CountUpNumber :end="47" />
              </div>
              <div class="text-xs text-[var(--text-3)] dark:text-slate-400">
                Live throughput signal for new orders
              </div>
            </div>
          </div>
          <div class="rounded-full border border-[var(--border)] bg-[var(--bg-warm)] px-3 py-1.5 text-xs font-semibold text-[var(--text-2)] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            4.9/5 average rating from students and researchers
          </div>
        </div>
      </UCard>

      <UCard class="border border-[var(--border)] bg-[linear-gradient(180deg,#ffffff_0%,#f5fffb_100%)] shadow-[0_10px_30px_rgba(15,33,55,0.05)] dark:border-slate-800 dark:bg-slate-950">
        <div class="mb-3 text-xs font-semibold tracking-[0.14em] text-[var(--text-3)] dark:text-slate-400">
          TRUSTED ACROSS ACADEMIC WORKFLOWS
        </div>
        <div class="relative overflow-hidden">
          <div class="proof-marquee flex w-max gap-3">
            <div
              v-for="badge in [...badges, ...badges]"
              :key="badge"
              class="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white px-3 py-2 text-xs font-semibold text-[var(--text-2)] shadow-[0_6px_18px_rgba(15,33,55,0.05)] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            >
              <span class="h-2 w-2 rounded-full bg-[var(--accent)]" />
              {{ badge }}
            </div>
          </div>
        </div>
      </UCard>
    </div>
  </UPageSection>
</template>
