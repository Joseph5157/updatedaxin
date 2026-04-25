<script setup lang="ts">
import UPageSection from '~/components/ui/UPageSection.vue'

type ServiceCard = {
  id: string
  title: string
  description: string
  icon: string
}

const serviceLinks: Record<string, string> = {
  turnitin: '/#pricing',
  drillbit: '/#pricing',
  ai: '/#pricing',
  para: '/#pricing',
  ref: '/#pricing',
  journal: '/#pricing'
}

const serviceHints: Record<string, string> = {
  turnitin: 'Most popular · Used by 70% of our clients',
  drillbit: 'Required by UGC & Indian university portals',
  ai: 'Detects GPT-4, Claude, Gemini & more',
  para: 'Human editors, not automated paraphrasers',
  ref: 'Supports APA 7, MLA 9, IEEE, Harvard & Chicago',
  journal: 'Scopus · UGC-CARE · Web of Science ready'
}

defineProps<{
  services: ServiceCard[]
}>()
</script>

<template>
  <UPageSection
    id="services"
    headline="CORE SERVICES"
    title="Everything you need to publish without risk"
    description="Pick the service that matches your submission workflow and review the report before you upload anything to your institution."
    class="sec-white"
  >
    <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <UCard
        v-for="(service, i) in services"
        :key="service.id"
        v-motion
        :initial="{ opacity: 0, y: 28 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 600, delay: i * 80, ease: [0.16, 1, 0.3, 1] } }"
        class="group relative h-full overflow-hidden border border-[var(--border)] bg-white/90 p-1 shadow-[0_10px_30px_rgba(15,33,55,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,33,55,0.12)] dark:border-slate-800 dark:bg-slate-900/90"
      >
        <div class="rounded-[1.35rem] bg-[linear-gradient(180deg,#ffffff_0%,#fbfffd_100%)] p-6 transition duration-300 group-hover:bg-[linear-gradient(180deg,#f8fffd_0%,#effcf8_100%)] dark:bg-slate-950">
          <div class="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-t)] text-[var(--accent-d)] shadow-[0_8px_18px_rgba(37,99,235,0.12)] transition duration-300 group-hover:scale-105 group-hover:bg-[var(--accent)] group-hover:text-white dark:bg-slate-800 dark:text-[var(--accent)]">
            <AppIcon :name="service.icon" />
          </div>
          <h3 class="text-xl font-semibold tracking-tight text-[var(--text)] dark:text-white">
            {{ service.title }}
          </h3>
          <p class="mt-3 text-sm leading-7 text-[var(--text-2)] dark:text-slate-300">
            {{ service.description }}
          </p>

          <!-- Hover-expand hint -->
          <div class="service-expand mt-2">
            <span class="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-t)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-d)] dark:bg-slate-800 dark:text-[var(--accent)]">
              <AppIcon name="info" class="h-3 w-3" />
              {{ serviceHints[service.id] }}
            </span>
          </div>

          <div class="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-3)] dark:border-slate-800 dark:text-slate-400">
            <span>Private workflow</span>
            <NuxtLink
              :to="serviceLinks[service.id] ?? '/#pricing'"
              class="flex items-center gap-1 text-[var(--text-3)] transition duration-300 group-hover:translate-x-1 group-hover:text-[var(--accent-d)] dark:group-hover:text-[var(--accent)]"
            >
              Explore
              <AppIcon name="arrow-right" class="h-3.5 w-3.5" />
            </NuxtLink>
          </div>
        </div>
      </UCard>
    </div>
  </UPageSection>
</template>
