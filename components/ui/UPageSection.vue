<script setup lang="ts">
defineProps<{
  id?: string
  headline?: string
  title?: string
  description?: string
}>()
</script>

<template>
  <section :id="id" :class="[$attrs.class]">
    <div class="container">
      <div v-if="headline || title || description" class="mb-12 text-center">
        <div v-if="headline" class="sec-tag mx-auto">
          {{ headline }}
        </div>
        <h2 v-if="title" class="mx-auto max-w-2xl text-balance">
          {{ title }}
        </h2>
        <p v-if="description" class="mx-auto mt-4 max-w-xl text-lg text-[var(--text-2)]">
          {{ description }}
        </p>
      </div>

      <slot />
    </div>
  </section>
</template>
