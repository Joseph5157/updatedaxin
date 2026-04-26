<template>
  <UBadge variant="subtle" color="success" class="inline-flex items-center gap-2 rounded-full px-3 py-2">
    <span class="relative flex h-2.5 w-2.5">
      <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-success-500 opacity-75" />
      <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-success-500" />
    </span>
    <span class="text-xs font-medium text-success-700">{{ label }}</span>
    <Transition name="counter" mode="out-in">
      <strong :key="count" class="tabular-nums text-sm font-black text-success-800">{{ count }}</strong>
    </Transition>
  </UBadge>
</template>

<script setup lang="ts">
interface Props {
  initial?: number
  min?: number
  max?: number
  interval?: number
  label?: string
}

const props = withDefaults(defineProps<Props>(), {
  initial: 47,
  min: 45,
  max: 52,
  interval: 30_000,
  label: 'Reports delivered in last 30 min'
})

const count = ref(props.initial)
let timer: ReturnType<typeof setInterval> | undefined

const update = () => {
  count.value = Math.floor(props.min + Math.random() * (props.max - props.min + 1))
}

onMounted(() => {
  update()
  timer = setInterval(update, props.interval)
})

onBeforeUnmount(() => {
  if (timer) {
    clearInterval(timer)
  }
})
</script>

<style scoped>
.counter-enter-active,
.counter-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.counter-enter-from,
.counter-leave-to {
  opacity: 0;
  transform: translateY(4px);
}
</style>
