<template>
  <UPageSection class="section-padding">
    <UContainer class="max-w-3xl">
      <div class="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 class="text-3xl font-black tracking-tight text-slate-950">Terms of Service</h1>
        <p class="mt-4 text-sm leading-7 text-slate-600">
          By using this site, you agree to contact us for service availability, pricing, and delivery terms. Report turnaround depends on the chosen plan and queue.
        </p>
      </div>
    </UContainer>
  </UPageSection>
</template>

<script setup lang="ts">
import { useSeo } from '~/composables/useSeo'

useSeo({
  title: 'Terms of Service',
  description: 'Terms of service for PlagExpert.',
  path: '/terms'
})
</script>
