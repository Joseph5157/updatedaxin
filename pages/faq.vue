<script setup lang="ts">
const { faqItems } = usePricing()

useSeoMeta({
  title: 'FAQ - Common Questions | PlagExpert',
  description:
    'Answers to common questions about document privacy, report delivery times, Turnitin vs Drillbit, AI detection, and how to submit your file.'
})
</script>

<template>
  <div>
    <FAQSection :items="faqItems" />
    <CTAFooter />
  </div>
</template>
