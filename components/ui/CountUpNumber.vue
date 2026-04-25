<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    end: number
    duration?: number
    decimals?: number
    prefix?: string
    suffix?: string
    start?: number
  }>(),
  {
    duration: 1400,
    decimals: 0,
    prefix: '',
    suffix: '',
    start: 0
  }
)

const root = ref<HTMLElement | null>(null)
const current = ref(props.start)
const hasAnimated = ref(false)
let observer: IntersectionObserver | null = null

const formatValue = (value: number) => {
  if (props.decimals > 0) {
    return value.toFixed(props.decimals)
  }

  return Math.round(value).toLocaleString('en-IN')
}

const animate = () => {
  if (hasAnimated.value) return
  hasAnimated.value = true

  const start = props.start
  const delta = props.end - start
  const startedAt = performance.now()

  const tick = (now: number) => {
    const progress = Math.min((now - startedAt) / props.duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)

    current.value = start + delta * eased

    if (progress < 1) {
      requestAnimationFrame(tick)
    }
  }

  requestAnimationFrame(tick)
}

onMounted(() => {
  if (!root.value) return

  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry?.isIntersecting) {
        animate()
        observer?.disconnect()
      }
    },
    {
      threshold: 0.35
    }
  )

  observer.observe(root.value)
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<template>
  <span ref="root">{{ prefix }}{{ formatValue(current) }}{{ suffix }}</span>
</template>
