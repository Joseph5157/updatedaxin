<script setup lang="ts">
const iconMap = {
  // navigation & actions
  target: 'lucide:target',
  'arrow-right': 'lucide:arrow-right',
  'chevron-left': 'lucide:chevron-left',
  'chevron-right': 'lucide:chevron-right',
  plus: 'lucide:plus',
  minus: 'lucide:minus',
  // status & feedback
  'check-circle': 'lucide:circle-check',
  'circle-check': 'lucide:circle-check',
  star: 'lucide:star',
  zap: 'lucide:zap',
  info: 'lucide:info',
  activity: 'lucide:activity',
  'loader-2': 'lucide:loader-circle',
  // time & people
  clock: 'lucide:clock',
  users: 'lucide:users',
  // security
  lock: 'lucide:lock',
  'shield-check': 'lucide:shield-check',
  // services
  search: 'lucide:search',
  'file-search': 'lucide:file-search',
  scan: 'lucide:scan',
  bot: 'lucide:bot',
  'pen-tool': 'lucide:pen-tool',
  globe: 'lucide:globe',
  'message-circle': 'lucide:message-circle',
  'bar-chart-2': 'lucide:chart-bar',
  sparkles: 'lucide:sparkles',
  'pen-line': 'lucide:pen-line',
  'book-open': 'lucide:book-open',
  'clipboard-check': 'lucide:clipboard-check',
  // how-it-works steps
  'credit-card': 'lucide:credit-card',
  upload: 'lucide:upload',
  'mail-check': 'lucide:mail-check'
} as const

const fallbackIcon = 'lucide:circle-question-mark'

defineProps<{
  name: keyof typeof iconMap | string
}>()
</script>

<template>
  <Icon :name="iconMap[name as keyof typeof iconMap] || fallbackIcon" />
</template>
