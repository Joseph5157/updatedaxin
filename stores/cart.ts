export interface CartItem {
  id: string
  planId: string
  title: string
  quantity: number
  price: number
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])

  const subtotal = computed(() => items.value.reduce((sum, item) => sum + item.price * item.quantity, 0))

  function addItem(item: CartItem) {
    const existing = items.value.find(entry => entry.id === item.id)
    if (existing) {
      existing.quantity += item.quantity
      return
    }
    items.value.push(item)
  }

  function removeItem(id: string) {
    items.value = items.value.filter(item => item.id !== id)
  }

  function clear() {
    items.value = []
  }

  return { items, subtotal, addItem, removeItem, clear }
})
