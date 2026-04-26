<template>
  <header :class="headerClass">
    <UContainer class="flex h-16 items-center justify-between gap-4">
      <NuxtLink to="/" class="flex items-center gap-2 text-lg font-black tracking-tight text-slate-950">
        <UIcon name="i-lucide-shield-check" class="h-6 w-6 text-primary-600" />
        <span>PlagExpert</span>
      </NuxtLink>

      <nav class="hidden items-center gap-2 md:flex">
        <UButton v-for="item in navItems" :key="item.label" :to="item.href" variant="ghost" color="neutral" size="sm" :label="item.label" />
      </nav>

      <div class="flex items-center gap-2">
        <UButton to="/pricing" variant="ghost" color="neutral" size="sm" label="Pricing" />
        <UButton
          :to="whatsappHref('Hello PlagExpert, I need help.')"
          target="_blank"
          rel="noopener"
          color="primary"
          size="sm"
          icon="i-lucide-message-circle"
          label="WhatsApp"
        />
      </div>
    </UContainer>
  </header>
</template>

<script setup lang="ts">
import { useWindowScroll } from '@vueuse/core'

const { whatsappHref } = useServices()
const { y } = useWindowScroll()
const scrolled = computed(() => y.value > 8)

const navItems = [
  { label: 'Services', href: '/#services' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/contact' }
] as const

const headerClass = computed(() => [
  'sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur',
  'transition-all duration-300',
  scrolled.value ? 'shadow-sm' : ''
].join(' '))
</script>
