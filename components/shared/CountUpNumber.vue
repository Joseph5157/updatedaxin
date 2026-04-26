<template>
  <span>{{ displayValue }}{{ suffix }}</span>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  end: number
  suffix?: string
  decimals?: number
}>(), {
  suffix: '',
  decimals: 0
})

const value = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

const format = (n: number) => n.toFixed(props.decimals).replace(/\.0+$/, '')

const stepCount = () => {
  const target = props.end
  const steps = 24
  const increment = target / steps

  timer = setInterval(() => {
    value.value = Math.min(target, value.value + increment)
    if (value.value >= target && timer) {
      clearInterval(timer)
      timer = null
    }
  }, 30)
}

onMounted(() => {
  stepCount()
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})

const displayValue = computed(() => format(value.value))
</script>
