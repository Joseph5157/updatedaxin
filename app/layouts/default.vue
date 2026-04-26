<template>
  <div class="min-h-screen bg-slate-50 text-slate-900">
    <AppHeader />

    <main>
      <slot />
    </main>

    <AppFooter />
    <AppStickyBar />
    <AppWhatsAppFloat />
  </div>
</template>

<script setup lang="ts">
import AppFooter from '../../components/AppFooter.vue'
import AppHeader from '../../components/AppHeader.vue'
import AppStickyBar from '../../components/AppStickyBar.vue'
import AppWhatsAppFloat from '../../components/AppWhatsAppFloat.vue'
</script>
