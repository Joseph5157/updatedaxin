<template>
  <UPageSection class="section-padding">
    <UContainer class="max-w-3xl">
      <div class="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 class="text-3xl font-black tracking-tight text-slate-950">Privacy Policy</h1>
        <p class="mt-4 text-sm leading-7 text-slate-600">
          We process your document only to generate the requested report. Files are handled through a privacy-first workflow and removed according to our retention policy after processing.
        </p>
      </div>
    </UContainer>
  </UPageSection>
</template>

<script setup lang="ts">
import { useSeo } from '~/composables/useSeo'

useSeo({
  title: 'Privacy Policy',
  description: 'Privacy policy for PlagExpert.',
  path: '/privacy'
})
</script>
