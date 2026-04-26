<template>
  <footer class="border-t border-slate-200 bg-white">
    <UContainer class="flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
      <div class="space-y-2">
        <div class="flex items-center gap-2 font-semibold text-slate-900">
          <UIcon name="i-lucide-shield-check" class="h-5 w-5 text-primary-600" />
          <span>PlagExpert Academic Integrity Services</span>
        </div>
        <p class="text-sm text-slate-500">Copyright 2026 PlagExpert Academic Integrity Services - plagexpert.in</p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <UButton v-for="link in links" :key="link.label" :to="link.href" variant="ghost" color="neutral" size="sm" :label="link.label" />
      </div>

      <UButton
        :to="whatsappHref('Hi PlagExpert, I want to discuss a report.')"
        target="_blank"
        rel="noopener"
        color="primary"
        variant="outline"
        icon="i-lucide-message-circle"
        aria-label="WhatsApp"
      />
    </UContainer>
  </footer>
</template>

<script setup lang="ts">
const { whatsappHref } = useServices()

const links = [
  { label: 'Pricing', href: '/pricing' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Contact', href: '/contact' }
] as const
</script>
