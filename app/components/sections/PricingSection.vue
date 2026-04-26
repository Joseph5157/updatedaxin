<script setup lang="ts">
const { pricingCards } = usePricing()
const { trackCta } = useCtaTracking()

const activeTab = ref<'turnitin' | 'drillbit'>('turnitin')

const tabs = [
  { id: 'turnitin' as const, label: 'Turnitin Plans' },
  { id: 'drillbit' as const, label: 'Drillbit Plans' }
] as const

const currentCards = computed(() => pricingCards[activeTab.value])

const chatLink = 'https://wa.me/919999999999?text=Hello%20PlagExpert%2C%20I%20need%20help'

const setActiveTab = (tab: 'turnitin' | 'drillbit') => {
  activeTab.value = tab
}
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
      <div class="grid w-full max-w-md gap-2 rounded-[1.5rem] border border-[var(--border)] bg-white p-2 shadow-[0_10px_30px_rgba(15,33,55,0.05)] dark:border-slate-800 dark:bg-slate-900 sm:max-w-none sm:grid-cols-2">
        <UButton
          v-for="option in tabs"
          :key="option.id"
          size="md"
          block
          :variant="activeTab === option.id ? 'solid' : 'ghost'"
          :color="activeTab === option.id ? 'primary' : 'neutral'"
          class="w-full justify-center rounded-[1rem] transition duration-300 hover:-translate-y-0.5"
          :class="activeTab === option.id ? 'shadow-[0_10px_24px_rgba(37,99,235,0.22)]' : ''"
          :aria-pressed="activeTab === option.id"
          @click="setActiveTab(option.id)"
        >
          {{ option.label }}
        </UButton>
      </div>
    </div>

    <Transition name="pricing-tab" mode="out-in">
      <div :key="activeTab" class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <UCard
          v-for="card in currentCards"
          :key="`${activeTab}-${card.id}`"
          class="relative flex h-full flex-col overflow-hidden border border-[var(--border)] bg-white shadow-[0_10px_30px_rgba(15,33,55,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,33,55,0.12)] dark:border-slate-800 dark:bg-slate-900"
          :class="{ 'ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-white dark:ring-[var(--accent)] dark:ring-offset-slate-950': card.featured }"
        >
          <div
            v-if="card.badge"
            class="mb-4 inline-flex w-fit rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-white shadow-[0_10px_20px_rgba(37,99,235,0.22)]"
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
              <span class="mt-1 inline-flex h-4 w-4 flex-none items-center justify-center rounded-full bg-[var(--accent-t)] text-[10px] font-bold text-[var(--accent)]">
                +
              </span>
              <span>{{ feature }}</span>
            </li>
          </ul>

          <div class="mt-6 grid gap-3 sm:grid-cols-2">
            <UButton
              block
              size="md"
              class="bg-gradient-to-r from-[var(--accent)] to-blue-400 text-white shadow-[0_14px_30px_rgba(37,99,235,0.2)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_rgba(37,99,235,0.28)]"
              :to="card.href"
              target="_blank"
              rel="noopener noreferrer"
              @click="trackCta({ location: 'pricing', label: `${card.name} buy`, href: card.href, variant: card.featured ? 'featured' : 'standard' })"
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
    </Transition>

    <UCard class="mt-6 border border-[var(--border)] bg-white/90 shadow-[0_10px_30px_rgba(15,33,55,0.05)] dark:border-slate-800 dark:bg-slate-900/90">
      <p class="text-sm leading-7 text-[var(--text-2)] dark:text-slate-300">
        Tip: <strong class="text-[var(--accent-d)]">Smart saving tip:</strong> Buying Basic 15 times costs 1,485. The Student plan gives 15 credits for 1,149 and unused credits stay available. That's <strong>336 saved</strong> by planning ahead.
      </p>
    </UCard>
  </UPageSection>
</template>

<style scoped>
.pricing-tab-enter-active,
.pricing-tab-leave-active {
  transition:
    opacity 220ms ease,
    transform 220ms ease;
}

.pricing-tab-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.pricing-tab-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
