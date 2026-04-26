<template>
  <UBadge variant="subtle" color="neutral" class="rounded-full px-3 py-1 transition hover:grayscale-0">
    <UIcon v-if="icon" :name="icon" class="mr-1 h-4 w-4" />
    <span>{{ text || name }}</span>
  </UBadge>
</template>

<script setup lang="ts">
defineProps<{
  name: string
  icon?: string
  text?: string
}>()
</script>
