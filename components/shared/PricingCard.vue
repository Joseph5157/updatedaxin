<template>
  <UCard :ui="cardUi" class="h-full">
    <div class="flex h-full flex-col">
      <div class="flex items-start justify-between gap-4">
        <div>
          <h3 class="text-xl font-black text-slate-950">{{ plan.title }}</h3>
          <p class="mt-1 text-sm text-slate-500">{{ plan.description }}</p>
        </div>
        <UBadge v-if="highlight || plan.popular" color="primary" variant="subtle" class="rounded-full px-3 py-1">
          Most Popular
        </UBadge>
      </div>

      <div class="mt-5">
        <div class="text-4xl font-black tracking-tight text-slate-950">{{ plan.price }}</div>
        <div class="mt-1 text-sm text-slate-500">{{ plan.cycle }}</div>
      </div>

      <ul class="mt-5 space-y-2.5 text-sm text-slate-700">
        <li v-for="feature in plan.features" :key="feature" class="flex items-start gap-2">
          <UIcon name="i-lucide-check" class="mt-0.5 h-4 w-4 text-emerald-500" />
          <span>{{ feature }}</span>
        </li>
      </ul>

      <div class="mt-6 grid gap-2 sm:grid-cols-2">
        <UButton :to="plan.ctaLink" color="primary" size="lg" block :label="plan.ctaText" @click="$emit('buy')" />
        <UButton :to="plan.ctaLink" color="neutral" variant="outline" size="lg" block label="Chat" @click="$emit('chat')" />
      </div>
    </div>
  </UCard>
</template>

<script setup lang="ts">
import type { PricingPlan } from '~/types'

defineProps<{
  plan: PricingPlan
  highlight?: boolean
}>()

defineEmits<{
  buy: []
  chat: []
}>()

const cardUi = {
  root: 'border border-slate-200 shadow-[0_12px_40px_rgba(15,23,42,0.06)]',
  body: 'p-5'
}
</script>
