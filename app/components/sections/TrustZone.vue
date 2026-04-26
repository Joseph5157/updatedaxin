<script setup lang="ts">
const features = [
  {
    icon: 'i-lucide-database-zap',
    title: 'No repository storage',
    description: 'Documents are never added to a public database. Your work stays yours.'
  },
  {
    icon: 'i-lucide-lock',
    title: 'End-to-end confidential',
    description: 'Only you receive the report, and the file is deleted after delivery.'
  },
  {
    icon: 'i-lucide-shield-check',
    title: 'Verified report handling',
    description: 'The report is prepared for academic submission workflows.'
  }
] as const
</script>

<template>
  <section id="trust" class="bg-[var(--navy)] py-16">
    <UContainer>
      <div class="mb-10 text-center">
        <p class="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-blue-400">CONFIDENTIAL BY DESIGN</p>
        <h2 class="text-3xl font-black tracking-tight text-white sm:text-4xl">
          100% confidential reports
        </h2>
        <p class="mx-auto mt-4 max-w-xl text-lg text-slate-300">
          Non-repository scans. Files never stored. Permanently deleted after your report is delivered.
        </p>
      </div>

      <div class="grid gap-4 sm:grid-cols-3">
        <div
          v-for="feature in features"
          :key="feature.title"
          class="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition duration-300 hover:bg-white/10"
        >
          <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
            <UIcon :name="feature.icon" class="h-6 w-6 text-blue-300" />
          </div>
          <h3 class="text-lg font-bold text-white">{{ feature.title }}</h3>
          <p class="mt-2 text-sm leading-7 text-slate-300">{{ feature.description }}</p>
        </div>
      </div>
    </UContainer>
  </section>
</template>
