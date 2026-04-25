<script setup lang="ts">
import UPageGrid from '~/components/ui/UPageGrid.vue'
import UPageSection from '~/components/ui/UPageSection.vue'

type IndustryTab = {
  id: string
  shortLabel: string
  title: string
  description: string[]
  label: string
  value: string
  stat: string
  tags: string[]
}

defineProps<{
  tabs: IndustryTab[]
}>()
</script>

<template>
  <UPageSection
    id="industries"
    headline="WHO USES PLAGEXPERT"
    title="Trusted across every stage of academic research"
    class="sec-white"
  >
    <UPageGrid class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <UCard
        v-for="tab in tabs"
        :key="tab.id"
        class="h-full border border-[var(--border)] bg-[var(--bg-warm)] shadow-[0_10px_30px_rgba(15,33,55,0.05)]"
      >
        <div class="mb-2 text-xs font-semibold tracking-[0.12em] text-[var(--text-3)]">
          {{ tab.shortLabel }}
        </div>
        <h3 class="mb-3 text-xl font-semibold tracking-tight text-[var(--text)]">
          {{ tab.title }}
        </h3>
        <div class="grid gap-3">
          <p
            v-for="line in tab.description"
            :key="line"
            class="text-sm leading-7 text-[var(--text-2)]"
          >
            {{ line }}
          </p>
        </div>

        <div class="mt-6 rounded-[1.5rem] border border-[var(--border)] bg-white p-5">
          <div class="text-xs font-semibold tracking-[0.12em] text-[var(--text-3)]">
            {{ tab.label }}
          </div>
          <div class="mt-2 text-4xl font-bold tracking-tight text-[var(--text)]">
            {{ tab.value }}
          </div>
          <div class="mt-2 text-sm leading-7 text-[var(--text-2)]">
            {{ tab.stat }}
          </div>
        </div>

        <div class="mt-5 flex flex-wrap gap-2">
          <span
            v-for="tag in tab.tags"
            :key="tag"
            class="rounded-full bg-[var(--accent-t)] px-3 py-1 text-xs font-semibold text-[var(--accent-d)]"
          >
            {{ tag }}
          </span>
        </div>
      </UCard>
    </UPageGrid>
  </UPageSection>
</template>
