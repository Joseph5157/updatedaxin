<template>
  <div class="grid gap-4 md:grid-cols-4">
    <button
      v-for="(step, index) in steps"
      :key="step.id"
      type="button"
      class="rounded-3xl border p-4 text-left transition"
      :class="index === activeIndex ? 'border-primary-500 bg-primary-50' : 'border-slate-200 bg-white hover:border-slate-300'"
      @click="$emit('update:activeIndex', index)"
    >
      <div
        class="flex h-12 w-12 items-center justify-center rounded-full border text-sm font-black"
        :class="index === activeIndex ? 'border-primary-600 bg-primary-600 text-white' : 'border-slate-200 bg-slate-50 text-slate-900'"
      >
        {{ String(index + 1).padStart(2, '0') }}
      </div>
      <h3 class="mt-4 text-lg font-bold text-slate-950">{{ step.title }}</h3>
      <p class="mt-2 text-sm leading-7 text-slate-600">{{ step.description }}</p>
    </button>
  </div>
</template>

<script setup lang="ts">
export interface Step {
  id: string
  title: string
  description: string
}

defineProps<{
  steps: Step[]
  activeIndex?: number
}>()

defineEmits<{
  'update:activeIndex': [index: number]
}>()
</script>
