<template>
  <div class="space-y-10 py-8">
    <section class="section-padding">
      <UContainer>
        <div class="mx-auto max-w-3xl text-center">
          <p class="section-kicker">PRICING</p>
          <h1 class="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Simple plans, credits stay available
          </h1>
          <p class="mt-4 text-lg text-slate-600">
            Compare Turnitin and Drillbit plans, then choose the file count that matches your workflow.
          </p>
        </div>
      </UContainer>
    </section>

    <PricingSection />

    <section class="section-padding bg-white">
      <UContainer>
        <div class="mx-auto max-w-4xl">
          <h2 class="text-2xl font-black tracking-tight text-slate-950">Plan comparison</h2>
          <div class="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <table class="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead class="bg-slate-50 text-slate-700">
                <tr>
                  <th class="px-4 py-3 font-semibold">Plan</th>
                  <th class="px-4 py-3 font-semibold">Price</th>
                  <th class="px-4 py-3 font-semibold">Cycle</th>
                  <th class="px-4 py-3 font-semibold">Best for</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                <tr v-for="plan in comparisonPlans" :key="plan.id">
                  <td class="px-4 py-4 font-semibold text-slate-950">{{ plan.name }}</td>
                  <td class="px-4 py-4 text-slate-600">₹{{ plan.amount }}</td>
                  <td class="px-4 py-4 text-slate-600">{{ plan.period }}</td>
                  <td class="px-4 py-4 text-slate-600">{{ plan.tagline }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </UContainer>
    </section>

    <section class="section-padding">
      <UContainer>
        <div class="mx-auto max-w-3xl text-center">
          <h2 class="text-2xl font-black tracking-tight text-slate-950">Need help choosing?</h2>
          <p class="mt-4 text-slate-600">
            Contact us for enterprise, department billing, or a custom quote for large batches.
          </p>
          <div class="mt-6">
            <UButton to="/contact" color="primary" size="lg" label="Contact support" />
          </div>
        </div>
      </UContainer>
    </section>
  </div>
</template>

<script setup lang="ts">
import { usePricing } from '~/composables/usePricing'
import { useSeo } from '~/composables/useSeo'

useSeo({
  title: 'Pricing - PlagExpert | Simple Plans, Credits Stay Available',
  description: 'Compare Turnitin and Drillbit plans with clear credit bundles, private workflow, and fast delivery.',
  path: '/pricing'
})

const { pricingCards } = usePricing()
const comparisonPlans = computed(() => [...pricingCards.turnitin])
</script>
