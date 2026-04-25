<script setup lang="ts">
import CTAFooter from '~/components/sections/CTAFooter.vue'
import FAQSection from '~/components/sections/FAQSection.vue'
import HeroSection from '~/components/sections/HeroSection.vue'
import HowItWorks from '~/components/sections/HowItWorks.vue'
import IndustriesSection from '~/components/sections/IndustriesSection.vue'
import PricingSection from '~/components/sections/PricingSection.vue'
import ServicesGrid from '~/components/sections/ServicesGrid.vue'
import StatsBar from '~/components/sections/StatsBar.vue'
import TestimonialsSection from '~/components/sections/TestimonialsSection.vue'
import TrustZone from '~/components/sections/TrustZone.vue'

const homeStore = useHomeStore()
const { activePricing } = storeToRefs(homeStore)

const { services } = useServices()
const { pricingCards, industryTabs, faqItems } = usePricing()

useHead({
  title: 'PlagExpert - Secure Plagiarism & AI Reports',
  meta: [
    {
      name: 'description',
      content:
        'PlagExpert helps researchers review similarity reports, AI detection, and submission readiness with a privacy-first workflow.'
    }
  ]
})
</script>

<template>
  <div>
    <HeroSection />
    <StatsBar />
    <ServicesGrid :services="services" />
    <HowItWorks />
    <TrustZone />
    <PricingSection
      :cards="pricingCards"
      :active-key="activePricing"
      @update:activeKey="activePricing = $event"
    />
    <TestimonialsSection />
    <IndustriesSection :tabs="industryTabs" />
    <FAQSection :items="faqItems" />
    <CTAFooter />
  </div>
</template>
