<script setup lang="ts">
import { useAttrs } from 'vue'
import NuxtPageSection from '@nuxt/ui/components/PageSection.vue'

defineOptions({ inheritAttrs: false })

const props = defineProps<{
  as?: unknown
  headline?: string
  icon?: unknown
  title?: string
  description?: string
  links?: unknown[]
  features?: unknown[]
  orientation?: unknown
  reverse?: boolean
  class?: unknown
  ui?: Record<string, unknown>
}>()

const attrs = useAttrs()
</script>

<template>
  <component :is="NuxtPageSection" v-bind="{ ...attrs, ...props }">
    <template #top>
      <slot name="top" />
    </template>

    <template #header>
      <slot name="header" />
    </template>

    <template #leading>
      <slot name="leading" />
    </template>

    <template #headline>
      <slot name="headline" />
    </template>

    <template #title>
      <slot name="title" />
    </template>

    <template #description>
      <slot name="description" />
    </template>

    <template #body>
      <slot name="body" />
    </template>

    <template #features>
      <slot name="features" />
    </template>

    <template #footer>
      <slot name="footer" />
    </template>

    <template #links>
      <slot name="links" />
    </template>

    <template #bottom>
      <slot name="bottom" />
    </template>

    <slot />
  </component>
</template>
