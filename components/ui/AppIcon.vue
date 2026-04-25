<script setup lang="ts">
const iconMap = {
  // navigation & actions
  target: 'lucide:target',
  'arrow-right': 'lucide:arrow-right',
  'chevron-left': 'lucide:chevron-left',
  'chevron-right': 'lucide:chevron-right',
  plus: 'lucide:plus',
  // status & feedback
  'check-circle': 'lucide:check-circle',
  star: 'lucide:star',
  zap: 'lucide:zap',
  info: 'lucide:info',
  // time & people
  clock: 'lucide:clock',
  users: 'lucide:users',
  // security
  lock: 'lucide:lock',
  'shield-check': 'lucide:shield-check',
  // services
  search: 'lucide:search',
  'bar-chart-2': 'lucide:bar-chart-2',
  sparkles: 'lucide:sparkles',
  'pen-line': 'lucide:pen-line',
  'book-open': 'lucide:book-open',
  'clipboard-check': 'lucide:clipboard-check',
  // how-it-works steps
  'credit-card': 'lucide:credit-card',
  upload: 'lucide:upload',
  'mail-check': 'lucide:mail-check'
} as const

defineProps<{
  name: keyof typeof iconMap
}>()
</script>

<template>
  <Icon :name="iconMap[name]" />
</template>
