<script setup lang="ts">
defineProps<{
  title: string
  description: string
  links: any[]
}>()
</script>

<template>
  <div class="sec-blush py-16">
    <div class="container text-center">
      <h2 class="text-4xl font-semibold tracking-tight">{{ title }}</h2>
      <p class="mt-4 mx-auto max-w-md text-lg text-[var(--text-2)]">
        {{ description }}
      </p>

      <div class="mt-8 flex flex-wrap justify-center gap-4">
        <NuxtLink
          v-for="(link, i) in links"
          :key="i"
          :to="link.to"
          :target="link.to.startsWith('http') ? '_blank' : undefined"
          class="btn"
          :class="link.label.includes('WhatsApp') ? 'btn-primary' : 'btn-outline'"
          @click="link.onClick?.()"
        >
          {{ link.label }}
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
