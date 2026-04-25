<script setup lang="ts">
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
    <Testimonials />
    <IndustriesSection :tabs="industryTabs" />
    <FAQSection :items="faqItems" />
    <CTAFooter />
  </div>
</template>
