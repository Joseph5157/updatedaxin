<script setup lang="ts">
import CTAFooter from '~/components/sections/CTAFooter.vue'
import PricingSection from '~/components/sections/PricingSection.vue'

const homeStore = useHomeStore()
const { activePricing } = storeToRefs(homeStore)
const { pricingCards } = usePricing()

useSeoMeta({
  title: 'Pricing - Turnitin & Drillbit Plans | PlagExpert',
  description:
    'Simple, transparent pricing for Turnitin and Drillbit similarity reports. Credits never expire. All plans include AI detection. Buy once, use anytime.'
})
</script>

<template>
  <div>
    <PricingSection
      :cards="pricingCards"
      :active-key="activePricing"
      @update:activeKey="activePricing = $event"
    />
    <CTAFooter />
  </div>
</template>
