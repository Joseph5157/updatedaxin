<template>
  <Motion
    as="section"
    class="relative overflow-hidden"
    :initial="initial"
    :while-in-view="whileInView"
    :transition="transition"
    :in-view-options="inViewOptions"
    v-bind="$attrs"
  >
    <div class="hero-blobs" aria-hidden="true" />
    <div class="relative z-10">
      <slot name="top" />

      <div v-if="headline || $slots.headline" class="mb-4">
        <slot name="headline">
          <UBadge v-if="headline" variant="subtle" color="primary" class="rounded-full px-4 py-2 text-sm font-semibold">
            {{ headline }}
          </UBadge>
        </slot>
      </div>

      <div class="space-y-4">
        <slot name="title">
          <h1 v-if="title" class="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-7xl">
            {{ title }}
          </h1>
        </slot>
        <slot name="description">
          <p v-if="description" class="max-w-3xl text-lg leading-8 text-slate-600 sm:text-xl">
            {{ description }}
          </p>
        </slot>
      </div>

      <div v-if="$slots.links || links.length" class="mt-6 flex flex-col gap-3 sm:flex-row">
        <slot name="links">
          <UButton v-for="link in links" :key="link.label" v-bind="link" />
        </slot>
      </div>

      <slot />
      <slot name="bottom" />
    </div>
  </Motion>
</template>

<script setup lang="ts">
import { useScrollAnimation } from '~/composables/useScrollAnimation'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  headline?: string
  title?: string
  description?: string
  links?: Array<Record<string, unknown>>
}>(), {
  links: () => []
})

const { initial, whileInView, transition, inViewOptions } = useScrollAnimation({ delay: 0, threshold: 0.2 })
const headline = computed(() => props.headline)
const title = computed(() => props.title)
const description = computed(() => props.description)
const links = computed(() => props.links)
</script>
