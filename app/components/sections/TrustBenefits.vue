<script setup lang="ts">
const benefits = [
  {
    icon: 'i-lucide-database-zap',
    title: 'Non-repository scan',
    description: 'Your document is checked without being added to a public database. Future drafts remain completely unaffected.'
  },
  {
    icon: 'i-lucide-clock-3',
    title: '10–30 minute delivery',
    description: 'Processed immediately after upload — often within 15 minutes. We operate 24/7 including weekends.'
  },
  {
    icon: 'i-lucide-trash-2',
    title: 'Files never stored',
    description: 'Reports delivered to you, then files are permanently deleted. Nothing retained beyond the report.'
  }
] as const
</script>

<template>
  <section class="bg-[var(--bg-blush)] py-16">
    <UContainer>
      <div class="mb-10 text-center">
        <p class="section-kicker mb-3">TRUST</p>
        <h2 class="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Fast, private reports<br class="hidden sm:block" /> without repository risk.
        </h2>
      </div>

      <div class="grid gap-5 sm:grid-cols-3">
        <div
          v-for="benefit in benefits"
          :key="benefit.title"
          class="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-[0_10px_30px_rgba(15,33,55,0.05)]"
        >
          <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-t)]">
            <UIcon :name="benefit.icon" class="h-6 w-6 text-[var(--accent)]" />
          </div>
          <h3 class="text-lg font-bold text-slate-950">{{ benefit.title }}</h3>
          <p class="mt-2 text-sm leading-7 text-slate-600">{{ benefit.description }}</p>
        </div>
      </div>
    </UContainer>
  </section>
</template>
