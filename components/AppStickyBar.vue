<template>
  <Transition name="sticky-bar">
    <div v-if="isVisible" class="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-[0_-10px_40px_rgba(15,23,42,0.08)] backdrop-blur md:hidden">
      <div class="mx-auto flex max-w-md items-center gap-2">
        <UButton to="/pricing" color="neutral" variant="soft" size="md" class="flex-1" label="View Plans" />
        <UButton
          :to="whatsappHref('Hi PlagExpert, I want to buy a report.')"
          target="_blank"
          rel="noopener"
          color="primary"
          size="md"
          class="flex-1"
          label="WhatsApp"
        />
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { useWindowScroll } from '@vueuse/core'
import { useServices } from '~/composables/useServices'

const { y } = useWindowScroll()
const { whatsappHref } = useServices()
const isVisible = computed(() => y.value > 700)
</script>

<style scoped>
.sticky-bar-enter-active,
.sticky-bar-leave-active {
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.sticky-bar-enter-from,
.sticky-bar-leave-to {
  opacity: 0;
  transform: translateY(16px);
}
</style>
