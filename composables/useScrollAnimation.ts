import { useIntersectionObserver, usePreferredReducedMotion } from '@vueuse/core'

export interface ScrollAnimationOptions {
  threshold?: number
  rootMargin?: string
  delay?: number
}

export const useScrollAnimation = (options: ScrollAnimationOptions = {}) => {
  const reducedMotion = usePreferredReducedMotion()
  const elRef = ref<HTMLElement | null>(null)
  const isVisible = ref(false)

  useIntersectionObserver(
    elRef,
    ([entry]) => {
      if (entry?.isIntersecting) {
        isVisible.value = true
      }
    },
    {
      threshold: options.threshold ?? 0.25,
      rootMargin: options.rootMargin ?? '0px 0px -10% 0px'
    }
  )

  const getDelay = (baseDelay = 0) => Number(((options.delay ?? 0) + baseDelay).toFixed(2))
  const initial = computed(() => (reducedMotion.value ? false : { opacity: 0, y: 20 }))
  const whileInView = computed(() => ({ opacity: 1, y: 0 }))
  const transition = computed(() => ({
    duration: reducedMotion.value ? 0 : 0.65,
    delay: reducedMotion.value ? 0 : options.delay ?? 0,
    ease: [0.16, 1, 0.3, 1] as const
  }))
  const inViewOptions = computed(() => ({ once: true, amount: options.threshold ?? 0.25 }))

  return {
    reducedMotion,
    isVisible,
    elRef,
    getDelay,
    initial,
    whileInView,
    transition,
    inViewOptions
  }
}

export const useStaggerAnimation = (itemCount: number, baseDelay = 0.08) => {
  const getDelay = (index: number) => Number((index * baseDelay).toFixed(2))

  return {
    itemCount,
    getDelay
  }
}
