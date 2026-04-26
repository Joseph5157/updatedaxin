import { useIntervalFn } from '@vueuse/core'
import type { Stat } from '~/types'

const stats = ref<Stat[]>([
  { value: '10,000+', label: 'Happy clients', icon: 'i-lucide-users' },
  { value: '4.9/5', label: 'Average rating', icon: 'i-lucide-star' },
  { value: '30 min', label: 'Average delivery', icon: 'i-lucide-clock' },
  { value: '100%', label: 'Confidential handling', icon: 'i-lucide-lock' }
])

export const useStats = () => stats

export const useLiveCounter = () => {
  const count = ref(47)

  const update = () => {
    count.value = 45 + Math.floor(Math.random() * 8)
  }

  const { pause, resume } = useIntervalFn(update, 30_000, { immediate: false })

  onMounted(() => {
    update()
    resume()
  })

  onBeforeUnmount(() => {
    pause()
  })

  return {
    count,
    start: resume,
    stop: pause
  }
}
