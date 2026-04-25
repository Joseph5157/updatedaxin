const SPRING = [0.16, 1, 0.3, 1] as const

export function useScrollAnimation() {
  /** Base hidden state — apply as :initial on every v-motion element */
  const initial = { opacity: 0, y: 28 } as const

  /**
   * Slide-up entrance triggered once when element enters viewport.
   * @param delay – ms before the transition starts (use i * step for stagger)
   */
  const visibleOnce = (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 600, delay, ease: SPRING }
  })

  /** Convenience: stagger n-th card at base-ms intervals */
  const stagger = (index: number, step = 80) => visibleOnce(index * step)

  return { initial, visibleOnce, stagger }
}
