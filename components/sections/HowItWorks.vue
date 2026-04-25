<script setup lang="ts">
import UPageGrid from '~/components/ui/UPageGrid.vue'
import UPageSection from '~/components/ui/UPageSection.vue'

const steps = [
  {
    step: 'STEP 01',
    title: 'Choose your service',
    description: "Select Turnitin or Drillbit based on your institution's requirements and document type.",
    icon: 'target'
  },
  {
    step: 'STEP 02',
    title: 'Select a plan & pay',
    description: 'Pick the right file count. Pay instantly via UPI, cards, or wallet through WhatsApp. Credits never expire.',
    icon: 'credit-card'
  },
  {
    step: 'STEP 03',
    title: 'Upload your document',
    description: 'Receive your secure dashboard credentials. Upload your file and our system processes it immediately.',
    icon: 'upload'
  },
  {
    step: 'STEP 04',
    title: 'Receive your report',
    description: 'Get your detailed PDF report by email. Uploaded files are removed after processing according to our retention policy.',
    icon: 'mail-check'
  }
] as const
</script>

<template>
  <UPageSection
    id="how"
    headline="HOW IT WORKS"
    title="Four steps to your clean report"
    description="Simple, secure, and fully automated. No friction."
    class="sec-warm"
  >
    <UPageGrid class="grid gap-4 md:grid-cols-2">
      <UCard
        v-for="(step, i) in steps"
        :key="step.step"
        v-motion
        :initial="{ opacity: 0, y: 28 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 600, delay: i * 100, ease: [0.16, 1, 0.3, 1] } }"
        class="group h-full border border-[var(--border)] bg-white shadow-[0_10px_30px_rgba(15,33,55,0.05)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(15,33,55,0.10)] dark:border-slate-800 dark:bg-slate-900"
      >
        <div class="flex items-start gap-4">
          <div class="flex h-12 w-12 flex-none items-center justify-center rounded-[14px] bg-[var(--accent-t)] text-[var(--accent-d)] transition duration-300 group-hover:scale-105 group-hover:bg-[var(--accent)] group-hover:text-white dark:bg-slate-800 dark:text-[var(--accent)]">
            <AppIcon :name="step.icon" />
          </div>
          <div class="min-w-0">
            <div class="mb-2 text-xs font-semibold tracking-[0.12em] text-[var(--text-3)] dark:text-slate-500">
              {{ step.step }}
            </div>
            <h3 class="mb-2 text-lg font-semibold tracking-tight text-[var(--text)] dark:text-white">
              {{ step.title }}
            </h3>
            <p class="text-sm leading-7 text-[var(--text-2)] dark:text-slate-400">
              {{ step.description }}
            </p>
          </div>
        </div>
      </UCard>
    </UPageGrid>
  </UPageSection>
</template>
