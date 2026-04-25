<script setup lang="ts">
import { useAttrs } from 'vue'
import NuxtPageGrid from '@nuxt/ui/components/PageGrid.vue'

defineOptions({ inheritAttrs: false })

const props = defineProps<{
  as?: unknown
  class?: unknown
  ui?: Record<string, unknown>
}>()

const attrs = useAttrs()
</script>

<template>
  <component :is="NuxtPageGrid" v-bind="{ ...attrs, ...props }">
    <slot />
  </component>
</template>
