<template>
  <Motion
    as="article"
    class="group h-full"
    :initial="initial"
    :while-in-view="whileInView"
    :transition="transition"
    :in-view-options="inViewOptions"
    :while-hover="interactive ? { y: -4, scale: 1.01 } : undefined"
    v-bind="$attrs"
  >
    <UCard :to="to" :target="target" :ui="cardUi">
      <div v-if="$slots.icon || icon" class="mb-4">
        <slot name="icon">
          <div v-if="icon" class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
            <UIcon :name="icon" class="h-6 w-6" />
          </div>
        </slot>
      </div>

      <div v-if="$slots.title || title || $slots.description || description" class="space-y-2">
        <slot name="title">
          <h3 v-if="title" class="text-lg font-bold text-slate-950">{{ title }}</h3>
        </slot>
        <slot name="description">
          <p v-if="description" class="text-sm leading-7 text-slate-600">{{ description }}</p>
        </slot>
      </div>

      <div class="mt-4">
        <slot />
      </div>

      <div v-if="$slots.footer" class="mt-4">
        <slot name="footer" />
      </div>
    </UCard>
  </Motion>
</template>

<script setup lang="ts">
import { useScrollAnimation } from '~/composables/useScrollAnimation'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  title?: string
  description?: string
  icon?: string
  to?: string
  target?: string
  interactive?: boolean
  delay?: number
}>(), {
  interactive: true,
  delay: 0
})

const { initial, whileInView, transition, inViewOptions } = useScrollAnimation({ delay: props.delay })

const cardUi = {
  root: 'h-full border border-slate-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.06)]',
  body: 'p-5'
}
</script>
