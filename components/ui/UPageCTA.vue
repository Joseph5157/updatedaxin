<template>
  <Motion
    as="section"
    class="bg-primary-600 text-white"
    :initial="initial"
    :while-in-view="whileInView"
    :transition="transition"
    :in-view-options="inViewOptions"
    v-bind="$attrs"
  >
    <div>
      <slot name="title">
        <h2 v-if="title" class="text-3xl font-black tracking-tight text-white sm:text-4xl">{{ title }}</h2>
      </slot>
      <slot name="description">
        <p v-if="description" class="mt-4 text-lg text-white/85">{{ description }}</p>
      </slot>
      <div v-if="$slots.links || links.length" class="mt-8 flex flex-col gap-3 sm:flex-row">
        <slot name="links">
          <UButton v-for="link in links" :key="link.label" v-bind="link" />
        </slot>
      </div>
      <slot />
    </div>
  </Motion>
</template>

<script setup lang="ts">
import { useScrollAnimation } from '~/composables/useScrollAnimation'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  title?: string
  description?: string
  links?: Array<Record<string, unknown>>
}>(), {
  links: () => []
})

const { initial, whileInView, transition, inViewOptions } = useScrollAnimation({ delay: 0 })
const title = computed(() => props.title)
const description = computed(() => props.description)
const links = computed(() => props.links)
</script>
