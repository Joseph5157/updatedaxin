<script setup lang="ts">
import { useAttrs } from 'vue'
import NuxtPageCTA from '@nuxt/ui/components/PageCTA.vue'

defineOptions({ inheritAttrs: false })

const props = defineProps<{
  as?: unknown
  class?: unknown
  title?: string
  description?: string
  orientation?: unknown
  reverse?: boolean
  variant?: unknown
  links?: unknown[]
  ui?: Record<string, unknown>
}>()

const attrs = useAttrs()
</script>

<template>
  <component :is="NuxtPageCTA" v-bind="{ ...attrs, ...props }">
    <template #top>
      <slot name="top" />
    </template>

    <template #header>
      <slot name="header" />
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
