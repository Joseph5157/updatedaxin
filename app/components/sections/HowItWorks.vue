<script setup lang="ts">
const steps = [
  {
    step: '01',
    title: 'Choose service',
    description: 'Select Turnitin, Drillbit, or iThenticate based on your institution\'s requirements.',
    icon: 'i-lucide-target'
  },
  {
    step: '02',
    title: 'Select plan & pay',
    description: 'Pay via UPI, cards, or wallet through WhatsApp. Credits never expire.',
    icon: 'i-lucide-credit-card'
  },
  {
    step: '03',
    title: 'Upload document',
    description: 'Receive dashboard credentials. Upload your file — processed immediately.',
    icon: 'i-lucide-upload'
  },
  {
    step: '04',
    title: 'Receive report',
    description: 'PDF emailed in 30 minutes, then your file is permanently deleted.',
    icon: 'i-lucide-mail-check'
  }
] as const
</script>

<template>
  <section id="how-it-works" class="bg-white py-16">
    <UContainer>
      <div class="mb-10 text-center">
        <p class="section-kicker mb-3">HOW IT WORKS</p>
        <h2 class="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Four steps to your clean report
        </h2>
        <p class="mx-auto mt-4 max-w-xl text-lg text-slate-600">
          Simple, secure, and fully private. No friction.
        </p>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="(step, i) in steps"
          :key="step.step"
          class="group relative rounded-2xl border border-[var(--border)] bg-[var(--bg-warm)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_18px_40px_rgba(37,99,235,0.10)]"
        >
          <!-- connector line (desktop) -->
          <div
            v-if="i < steps.length - 1"
            class="absolute -right-2 top-10 hidden h-0.5 w-4 bg-slate-200 lg:block"
          />

          <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-t)] transition duration-300 group-hover:bg-[var(--accent)]">
            <UIcon :name="step.icon" class="h-6 w-6 text-[var(--accent)] transition duration-300 group-hover:text-white" />
          </div>

          <div class="mb-2 text-xs font-bold tracking-[0.16em] text-slate-400">STEP {{ step.step }}</div>
          <h3 class="text-base font-bold text-slate-950">{{ step.title }}</h3>
          <p class="mt-2 text-sm leading-6 text-slate-600">{{ step.description }}</p>
        </div>
      </div>
    </UContainer>
  </section>
</template>
