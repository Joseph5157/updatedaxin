<template>
  <MotionConfig reduced-motion="user">
    <UApp>
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </UApp>
  </MotionConfig>
</template>

<script setup lang="ts">
useHead({
  htmlAttrs: {
    class: 'light',
    style: 'color-scheme: light'
  }
})
</script>
