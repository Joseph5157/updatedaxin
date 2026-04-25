<script setup lang="ts">
import UPageHero from '~/components/ui/UPageHero.vue'

const { trackCta } = useCtaTracking()

const heroMetrics = [
  {
    label: 'Happy clients',
    value: 10000,
    suffix: '+',
    icon: 'users'
  },
  {
    label: 'Reports in last 30 min',
    value: 47,
    suffix: '',
    icon: 'zap'
  },
  {
    label: 'Average delivery',
    value: 30,
    suffix: ' min',
    icon: 'clock'
  },
  {
    label: 'Confidential handling',
    value: 100,
    suffix: '%',
    icon: 'shield-check'
  }
] as const

const proofPills = [
  '4.9/5 average rating',
  'Privacy-first workflow',
  'Turnitin + Drillbit'
] as const

const whatsappBuyLink = 'https://wa.me/919999999999?text=I%20want%20to%20buy%20a%20PlagExpert%20plan'
const whatsappChatLink = 'https://wa.me/919999999999?text=Hello%20PlagExpert%2C%20I%20need%20help'
</script>

<template>
  <section id="home">
    <div class="container px-4 py-8 sm:px-6 lg:py-12">
      <UPageHero
        headline="India's No.1 Academic Integrity Service"
        title="Your thesis deserves a clean report"
        description="Turnitin and Drillbit similarity reports with a privacy-first workflow. We avoid unnecessary retention, keep the process confidential, and deliver reports quickly."
        class="overflow-hidden rounded-[2.25rem] border border-[var(--border)] bg-[linear-gradient(180deg,#ffffff_0%,#f6fffb_100%)] px-6 py-10 shadow-[0_24px_90px_rgba(15,33,55,0.10)] dark:border-slate-800 dark:bg-slate-950 sm:px-8 sm:py-12 lg:px-12 lg:py-14"
      >
        <template #links>
          <UButton
            size="xl"
            class="bg-gradient-to-r from-[var(--accent)] to-blue-400 text-white shadow-[0_14px_30px_rgba(37,99,235,0.25)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_rgba(37,99,235,0.32)] dark:from-blue-500 dark:to-sky-400"
            :to="whatsappBuyLink"
            target="_blank"
            rel="noopener noreferrer"
            @click="trackCta({ location: 'hero', label: 'Buy report', href: whatsappBuyLink, variant: 'primary' })"
          >
            Buy your report
          </UButton>
          <UButton
            size="xl"
            variant="outline"
            class="border-[var(--border-2)] bg-white/80 text-[var(--text)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent-t)] dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            :to="whatsappChatLink"
            target="_blank"
            rel="noopener noreferrer"
            @click="trackCta({ location: 'hero', label: 'WhatsApp chat', href: whatsappChatLink, variant: 'secondary' })"
          >
            WhatsApp Us
          </UButton>
        </template>

        <template #bottom>
          <div class="mt-10 grid gap-4">
            <div class="flex flex-col gap-4 rounded-[1.5rem] border border-[var(--border)] bg-white/85 p-4 shadow-[0_10px_30px_rgba(15,33,55,0.05)] backdrop-blur dark:border-slate-800 dark:bg-slate-900/85 lg:flex-row lg:items-center lg:justify-between">
              <div class="flex items-center gap-3">
                <span class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-t)] text-[var(--accent-d)]">
                  <AppIcon name="sparkles" />
                </span>
                <div>
                  <div class="text-sm font-semibold text-[var(--text)] dark:text-white">
                    Reports delivered in the last 30 min: <CountUpNumber :end="47" suffix="" />
                  </div>
                  <div class="text-xs text-[var(--text-3)] dark:text-slate-400">
                    Live delivery signal, updated from recent throughput
                  </div>
                </div>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <span
                  v-for="pill in proofPills"
                  :key="pill"
                  class="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-warm)] px-3 py-1.5 text-xs font-semibold text-[var(--text-2)] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  <span class="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  {{ pill }}
                </span>
              </div>
            </div>

            <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <UCard
                v-for="(metric, i) in heroMetrics"
                :key="metric.label"
                v-motion
                :initial="{ opacity: 0, y: 28 }"
                :visible-once="{ opacity: 1, y: 0, transition: { duration: 600, delay: i * 80, ease: [0.16, 1, 0.3, 1] } }"
                class="border border-[var(--border)] bg-white/90 text-center shadow-[0_10px_30px_rgba(15,33,55,0.05)] dark:border-slate-800 dark:bg-slate-900/90"
              >
                <div class="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-t)] text-[var(--accent-d)] dark:bg-slate-800 dark:text-[var(--accent)]">
                  <AppIcon :name="metric.icon" />
                </div>
                <div class="text-3xl font-bold tracking-tight text-[var(--text)] dark:text-white">
                  <CountUpNumber :end="metric.value" :suffix="metric.suffix" />
                </div>
                <div class="mt-1 text-sm text-[var(--text-3)] dark:text-slate-400">
                  {{ metric.label }}
                </div>
              </UCard>
            </div>
          </div>
        </template>
      </UPageHero>
    </div>
  </section>
</template>
