<script setup lang="ts">
type PriceCard = {
  name: string
  tagline: string
  amount: string
  period: string
  features: string[]
  cta: string
  featured?: boolean
  badge?: string
  customSize?: boolean
}

defineProps<{
  activeKey: 'turnitin' | 'drillbit'
  cards: Record<'turnitin' | 'drillbit', readonly PriceCard[]>
}>()

defineEmits<{
  'update:activeKey': [value: 'turnitin' | 'drillbit']
}>()

const { trackCta } = useCtaTracking()

const buyLinks = {
  turnitin: 'https://wa.me/919999999999?text=I%20want%20to%20buy%20a%20PlagExpert%20plan',
  drillbit: 'https://wa.me/919999999999?text=I%20want%20to%20buy%20a%20Drillbit%20report'
} as const

const chatLink = 'https://wa.me/919999999999?text=Hello%20PlagExpert%2C%20I%20need%20help'
</script>

<template>
  <UPageSection
    id="pricing"
    headline="PRICING"
    title="Simple plans. Credits stay available."
    description="No hidden fees. Buy once, use anytime. All plans include plagiarism and AI review."
    class="sec-warm"
  >
    <div class="mb-8 flex justify-center">
      <div class="inline-flex rounded-full border border-[var(--border)] bg-white p-1 shadow-[0_10px_30px_rgba(15,33,55,0.05)] dark:border-slate-800 dark:bg-slate-900">
        <UButton
          size="sm"
          :variant="activeKey === 'turnitin' ? 'solid' : 'ghost'"
          :color="activeKey === 'turnitin' ? 'primary' : 'neutral'"
          class="rounded-full transition duration-300 hover:-translate-y-0.5"
          @click="$emit('update:activeKey', 'turnitin')"
        >
          Turnitin Plans
        </UButton>
        <UButton
          size="sm"
          :variant="activeKey === 'drillbit' ? 'solid' : 'ghost'"
          :color="activeKey === 'drillbit' ? 'primary' : 'neutral'"
          class="rounded-full transition duration-300 hover:-translate-y-0.5"
          @click="$emit('update:activeKey', 'drillbit')"
        >
          Drillbit Plans
        </UButton>
      </div>
    </div>

    <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      <UCard
        v-for="card in cards[activeKey]"
        :key="card.name"
        class="relative flex h-full flex-col overflow-hidden border border-[var(--border)] bg-white shadow-[0_10px_30px_rgba(15,33,55,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,33,55,0.12)] dark:border-slate-800 dark:bg-slate-900"
        :class="{ 'ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-white dark:ring-emerald-400 dark:ring-offset-slate-950': card.featured }"
      >
        <div
          v-if="card.badge"
          class="mb-4 inline-flex w-fit rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-white shadow-[0_10px_20px_rgba(14,168,130,0.22)]"
        >
          {{ card.badge }}
        </div>

        <div class="text-lg font-bold tracking-tight text-[var(--text)]">
          {{ card.name }}
        </div>
        <div class="mt-1 text-sm text-[var(--text-3)]">
          {{ card.tagline }}
        </div>

        <div class="mt-6 flex items-start gap-1 text-[var(--text)] dark:text-white">
          <span class="mt-2 text-xl font-medium">Rs.</span>
          <span class="text-5xl font-bold tracking-tight" :class="card.customSize ? 'text-[2.4rem]' : ''">
            {{ card.amount }}
          </span>
        </div>
        <div class="mt-2 text-sm text-[var(--text-3)]">
          {{ card.period }}
        </div>

        <div class="my-6 h-px bg-[var(--border)]" />

        <ul class="grid gap-3">
          <li
            v-for="feature in card.features"
            :key="feature"
            class="flex items-start gap-2 text-sm text-[var(--text-2)]"
          >
            <span
              class="mt-1 inline-flex h-4 w-4 flex-none items-center justify-center rounded-full bg-[var(--accent-t)] text-[10px] font-bold text-[var(--accent)]"
            >
              +
            </span>
            <span>{{ feature }}</span>
          </li>
        </ul>

        <div class="mt-6 grid gap-3 sm:grid-cols-2">
          <UButton
            block
            size="md"
            class="bg-gradient-to-r from-[var(--accent)] to-emerald-400 text-white shadow-[0_14px_30px_rgba(14,168,130,0.2)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_rgba(14,168,130,0.28)]"
            :to="buyLinks[activeKey]"
            target="_blank"
            rel="noopener noreferrer"
            @click="trackCta({ location: 'pricing', label: `${card.name} buy`, href: buyLinks[activeKey], variant: card.featured ? 'featured' : 'standard' })"
          >
            {{ card.cta }}
          </UButton>
          <UButton
            block
            size="md"
            variant="outline"
            class="border-[var(--border-2)] bg-white text-[var(--text)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent-t)] dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            :to="chatLink"
            target="_blank"
            rel="noopener noreferrer"
            @click="trackCta({ location: 'pricing', label: `${card.name} chat`, href: chatLink, variant: 'secondary' })"
          >
            Chat
          </UButton>
        </div>
      </UCard>
    </div>

    <UCard class="mt-6 border border-[var(--border)] bg-white/90 shadow-[0_10px_30px_rgba(15,33,55,0.05)] dark:border-slate-800 dark:bg-slate-900/90">
      <p class="text-sm leading-7 text-[var(--text-2)] dark:text-slate-300">
        Tip: <strong class="text-[var(--accent-d)]">Smart saving tip:</strong> Buying Basic 15 times costs 1,485. The Student plan gives 15 credits for 1,149 and unused credits stay available. That's <strong>336 saved</strong> by planning ahead.
      </p>
    </UCard>
  </UPageSection>
</template>
