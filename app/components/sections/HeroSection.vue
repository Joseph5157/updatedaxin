<script setup lang="ts">
const { trackCta } = useCtaTracking()
const { whatsappHref } = useServices()

const buyLink  = whatsappHref('Hi PlagExpert, I want to buy a report.')
const chatLink = whatsappHref('Hello PlagExpert, I need help choosing a plan.')

const pills = [
  '10,000+ happy clients',
  '24/7 support',
  'Non-repository scans',
  'Files permanently deleted after delivery'
] as const

const mockDocs = [
  { label: 'Turnitin Report', similarity: '8%',  icon: 'i-lucide-file-check-2', color: 'text-emerald-600 bg-emerald-50' },
  { label: 'Drillbit Report', similarity: '11%', icon: 'i-lucide-scan-line',     color: 'text-blue-600 bg-blue-50' }
] as const
</script>

<template>
  <section id="home" class="overflow-hidden bg-white">
    <UContainer class="grid min-h-[calc(100vh-64px)] gap-10 py-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20">

      <!-- Left: copy -->
      <div class="flex flex-col gap-6">
        <div class="flex flex-wrap gap-2">
          <span
            v-for="pill in pills"
            :key="pill"
            class="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {{ pill }}
          </span>
        </div>

        <h1 class="text-4xl font-black leading-[1.1] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.5rem]">
          Your thesis deserves<br class="hidden sm:block" />
          a <span class="text-[var(--accent)]">clean report.</span>
        </h1>

        <p class="max-w-lg text-lg leading-8 text-slate-600">
          Authentic Turnitin &amp; Drillbit similarity reports with AI detection.
          Non-repository scans. Files never stored. Delivery in 10–30 minutes.
        </p>

        <div class="flex flex-wrap gap-3">
          <UButton
            size="lg"
            color="primary"
            :to="buyLink"
            target="_blank"
            rel="noopener noreferrer"
            class="shadow-[0_14px_30px_rgba(37,99,235,0.28)] transition duration-200 hover:-translate-y-0.5"
            @click="trackCta({ location: 'hero', label: 'Get report on WhatsApp', href: buyLink, variant: 'primary' })"
          >
            Get report on WhatsApp
          </UButton>
          <UButton
            size="lg"
            variant="outline"
            color="neutral"
            to="/#how-it-works"
            class="transition duration-200 hover:-translate-y-0.5"
          >
            How it works
          </UButton>
        </div>

        <p class="text-sm text-slate-500">
          Non-repository scan. Files never stored. Permanently deleted after delivery.
        </p>
      </div>

      <!-- Right: mockup -->
      <div class="relative hidden lg:flex lg:items-center lg:justify-center">
        <!-- Blobs -->
        <div class="absolute -left-12 -top-12 h-72 w-72 rounded-full bg-blue-100/70 blur-3xl" />
        <div class="absolute -bottom-8 -right-8 h-56 w-56 rounded-full bg-emerald-100/60 blur-3xl" />

        <div class="relative flex flex-col gap-4">
          <!-- Report cards mockup -->
          <div
            v-for="(doc, i) in mockDocs"
            :key="doc.label"
            class="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-[0_16px_40px_rgba(15,33,55,0.10)] transition duration-300 hover:-translate-y-1"
            :class="i === 0 ? 'ml-8' : 'mr-8'"
          >
            <div :class="['flex h-12 w-12 flex-none items-center justify-center rounded-xl text-lg', doc.color]">
              <UIcon :name="doc.icon" class="h-6 w-6" />
            </div>
            <div>
              <div class="font-semibold text-slate-950">{{ doc.label }}</div>
              <div class="text-sm text-slate-500">Similarity: <span class="font-bold text-emerald-600">{{ doc.similarity }}</span></div>
            </div>
            <UIcon name="i-lucide-check-circle-2" class="ml-auto h-5 w-5 text-emerald-500" />
          </div>

          <!-- Live badge -->
          <div class="mx-auto flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm">
            <span class="relative flex h-2.5 w-2.5">
              <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            PDF emailed in 30 minutes, then file deleted
          </div>
        </div>
      </div>
    </UContainer>

    <!-- Stats ticker bar -->
    <div class="border-t border-slate-100 bg-slate-50">
      <UContainer>
        <div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-3 text-sm font-medium text-slate-600">
          <span class="flex items-center gap-1.5">
            <UIcon name="i-lucide-users" class="h-4 w-4 text-[var(--accent)]" />
            10,000+ happy clients
          </span>
          <span class="hidden text-slate-300 sm:block">•</span>
          <span class="flex items-center gap-1.5">
            <UIcon name="i-lucide-headphones" class="h-4 w-4 text-[var(--accent)]" />
            24/7 support
          </span>
          <span class="hidden text-slate-300 sm:block">•</span>
          <span class="flex items-center gap-1.5">
            <UIcon name="i-lucide-shield-check" class="h-4 w-4 text-[var(--accent)]" />
            Non-repository scans
          </span>
          <span class="hidden text-slate-300 sm:block">•</span>
          <span class="flex items-center gap-1.5">
            <UIcon name="i-lucide-trash-2" class="h-4 w-4 text-[var(--accent)]" />
            Files permanently deleted after delivery
          </span>
        </div>
      </UContainer>
    </div>
  </section>
</template>
