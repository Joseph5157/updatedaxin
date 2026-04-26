<template>
  <UCard :ui="cardUi" class="group h-full">
    <div class="flex items-center gap-1 text-amber-400">
      <UIcon v-for="star in testimonial.rating" :key="star" name="i-lucide-star" class="h-4 w-4 fill-current stroke-current" />
    </div>

    <div class="mt-5 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent-t)] text-[var(--accent)] shadow-[0_8px_18px_rgba(37,99,235,0.12)] transition duration-300 group-hover:scale-105">
      <UIcon name="i-lucide-message-circle" class="h-5 w-5" />
    </div>

    <p class="mt-5 text-base leading-8 tracking-tight text-[var(--text)] dark:text-white">
      "{{ testimonial.quote }}"
    </p>

    <div class="mt-6 flex items-center gap-3">
      <div class="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)] font-bold text-white shadow-[0_10px_22px_rgba(37,99,235,0.24)]">
        {{ testimonial.initials }}
      </div>
      <div>
        <div class="font-semibold text-[var(--text)] dark:text-white">{{ testimonial.name }}</div>
        <div class="text-sm text-[var(--text-3)] dark:text-slate-400">{{ testimonial.role }}</div>
      </div>
    </div>
  </UCard>
</template>

<script setup lang="ts">
import type { Testimonial } from '~/types'

defineProps<{
  testimonial: Testimonial
}>()

const cardUi = {
  root: 'border border-[var(--border)] bg-gradient-to-br from-white to-[var(--accent-t)]/40 shadow-[0_10px_30px_rgba(15,33,55,0.05)] dark:border-slate-800 dark:from-slate-900 dark:to-slate-950/80',
  body: 'p-6'
}
</script>
