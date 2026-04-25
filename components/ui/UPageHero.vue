<script setup lang="ts">
defineProps<{
  headline?: string
  title?: string
  description?: string
}>()
</script>

<template>
  <div class="text-center">
    <div v-if="headline" class="sec-tag mx-auto mb-4">
      {{ headline }}
    </div>
    <h1 v-if="title" class="mx-auto max-w-3xl text-balance">
      {{ title }}
    </h1>
    <p v-if="description" class="mx-auto mt-6 max-w-xl text-xl text-[var(--text-2)]">
      {{ description }}
    </p>

    <div class="mt-10 flex flex-wrap justify-center gap-4">
      <slot name="links" />
    </div>

    <slot name="bottom" />
  </div>
</template>
