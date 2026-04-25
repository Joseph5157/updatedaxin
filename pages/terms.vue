<script setup lang="ts">
useHead({
  title: 'Terms of Service - PlagExpert',
  meta: [
    {
      name: 'description',
      content:
        'Terms of service overview for PlagExpert, including service use, responsibilities, and support contact.'
    }
  ]
})
</script>

<template>
  <StaticPage
    eyebrow="Terms"
    title="Terms of service"
    intro="This page provides a simple framework for the service terms. It should be finalized with the actual business rules and reviewed before production use."
  >
    <div class="static-copy">
      <section class="static-card">
        <h2>Use of the service</h2>
        <p>
          Users should provide accurate information and use the service only for lawful academic or editorial purposes.
        </p>
      </section>
      <section class="static-card">
        <h2>Reports and outcomes</h2>
        <p>
          Reports are informational outputs and do not guarantee any institutional decision or acceptance outcome.
        </p>
      </section>
      <section class="static-card">
        <h2>Payments</h2>
        <p>
          Pricing, credits, and refunds should be documented clearly in the final policy text for customers before purchase.
        </p>
      </section>
      <section class="static-card">
        <h2>Support</h2>
        <p>
          Service questions should go through the contact link in the footer or the WhatsApp support route.
        </p>
      </section>
    </div>
  </StaticPage>
</template>
