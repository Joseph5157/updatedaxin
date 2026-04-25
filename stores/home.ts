export const useHomeStore = defineStore('home', () => {
  const activePricing = ref<'turnitin' | 'drillbit'>('turnitin')

  return {
    activePricing
  }
})
