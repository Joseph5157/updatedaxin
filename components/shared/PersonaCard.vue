<template>
  <UPageCard :title="persona.title" :description="persona.description" :icon="persona.icon" class="h-full">
    <template #footer>
      <div class="space-y-4">
        <UBadge color="primary" variant="subtle" class="rounded-full px-3 py-1">{{ persona.popularPlan }}</UBadge>
        <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div class="text-sm font-semibold text-slate-500">{{ persona.metricLabel }}</div>
          <div class="mt-1 text-lg font-black text-slate-950">{{ persona.metric }}</div>
        </div>
        <div class="flex flex-wrap gap-2">
          <UBadge v-for="tag in persona.tags" :key="tag" color="neutral" variant="subtle" class="rounded-full px-3 py-1">
            {{ tag }}
          </UBadge>
        </div>
      </div>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { Persona } from '~/types'

defineProps<{
  persona: Persona
}>()
</script>
