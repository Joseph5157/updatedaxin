<template>
  <div :class="['grid', gapClass, columnsClass]" v-bind="$attrs">
    <slot />
  </div>
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  columns?: string | number
  gap?: string
}>(), {
  gap: 'gap-6'
})

const columnsClass = computed(() => {
  if (typeof props.columns === 'number') {
    return `grid-cols-${props.columns}`
  }

  return props.columns || 'grid-cols-1'
})

const gapClass = computed(() => props.gap)
</script>
