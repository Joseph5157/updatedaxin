<template>
  <UCard :ui="cardUi" class="h-full group transition hover:-translate-y-1">
    <div class="inline-flex h-12 w-12 items-center justify-center rounded-2xl" :class="variant === 'dark' ? 'bg-white/10 text-white' : 'bg-primary-50 text-primary-600'">
      <UIcon :name="icon" class="h-6 w-6" />
    </div>
    <h3 class="mt-4 text-lg font-bold" :class="variant === 'dark' ? 'text-white' : 'text-slate-950'">{{ title }}</h3>
    <p class="mt-2 text-sm leading-7" :class="variant === 'dark' ? 'text-slate-300' : 'text-slate-600'">{{ description }}</p>
  </UCard>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  icon: string
  title: string
  description: string
  variant?: 'default' | 'dark'
}>(), {
  variant: 'default'
})

const cardUi = {
  root: 'border border-slate-200 bg-white shadow-sm',
  body: 'p-5'
}
</script>
