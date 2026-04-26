<template>
  <div>
    <HeroSection />
    <TrustBenefits />
    <HowItWorks />
    <ServicesSection />
    <TestimonialsSection />
    <WhoUsesSection />
    <PricingSection />
    <FAQSection />
    <TrustZone />
    <FinalCTA />
  </div>
</template>

<script setup lang="ts">
import { useSeo } from '~/composables/useSeo'

useSeo({
  title: "PlagExpert - Turnitin & Drillbit Reports | India's #1 Academic Integrity Service",
  description: 'Get plagiarism and AI detection reports with privacy-first workflow. Fast delivery, confidential handling.',
  path: '/'
})
</script>
