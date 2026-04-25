<script setup lang="ts">
defineProps<{
  eyebrow: string
  title: string
  intro: string
}>()
</script>

<template>
  <section class="static-page">
    <div class="container static-page__inner">
      <div class="static-page__header">
        <div class="sec-tag">{{ eyebrow }}</div>
        <h1 class="static-page__title">{{ title }}</h1>
        <p class="static-page__intro">{{ intro }}</p>
      </div>
      <div class="static-page__body">
        <slot />
      </div>
    </div>
  </section>
</template>
