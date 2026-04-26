<template>
  <div class="fixed bottom-6 right-6 z-50">
    <UTooltip text="Chat with us" :delay-duration="200">
      <div class="relative">
        <span class="pulse-ring" aria-hidden="true" />
        <UButton
          :to="href"
          target="_blank"
          rel="noopener"
          aria-label="Chat with us"
          class="relative rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#20c85b]"
          size="lg"
          icon="i-lucide-message-circle"
        />
      </div>
    </UTooltip>
  </div>
</template>

<script setup lang="ts">
import { useServices } from '~/composables/useServices'

const props = withDefaults(defineProps<{
  phone?: string
  message?: string
}>(), {
  phone: '919999999999',
  message: 'Hi PlagExpert!'
})

const { whatsappHref } = useServices()
const href = computed(() => whatsappHref(props.message, props.phone))
</script>
