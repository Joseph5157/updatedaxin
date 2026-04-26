<template>
  <Motion
    as="section"
    :initial="initial"
    :while-in-view="whileInView"
    :transition="transition"
    :in-view-options="inViewOptions"
    v-bind="$attrs"
  >
    <div v-if="headline || title || description || $slots.headline || $slots.title || $slots.description" :class="orientationClass">
      <div class="max-w-3xl">
        <slot name="headline">
          <p v-if="headline" class="section-kicker">{{ headline }}</p>
        </slot>
        <slot name="title">
          <h2 v-if="title" class="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">{{ title }}</h2>
        </slot>
        <slot name="description">
          <p v-if="description" class="mt-4 text-lg text-slate-600">{{ description }}</p>
        </slot>
      </div>
    </div>

    <div :class="contentClass">
      <slot />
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
  orientation?: 'vertical' | 'horizontal'
}>(), {
  orientation: 'vertical'
})

const { initial, whileInView, transition, inViewOptions } = useScrollAnimation({ delay: 0 })
const orientationClass = computed(() => props.orientation === 'horizontal' ? 'grid gap-6 lg:grid-cols-[1fr_1.2fr]' : '')
const contentClass = computed(() => 'mt-8')
</script>
