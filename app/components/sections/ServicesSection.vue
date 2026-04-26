<script setup lang="ts">
const { services } = useServices()

const activeId = ref(services.value[0]?.id ?? 'turnitin')
const activeService = computed(() => services.value.find(s => s.id === activeId.value) ?? services.value[0])

const stats = [
  { value: '10,000+', label: 'Happy clients',       icon: 'i-lucide-users' },
  { value: '30 min',  label: 'Avg. delivery',       icon: 'i-lucide-clock-3' },
  { value: '24/7',    label: 'Support',              icon: 'i-lucide-headphones' },
  { value: '0%',      label: 'Repository risk',     icon: 'i-lucide-shield-off' },
  { value: '100%',    label: 'Confidential',         icon: 'i-lucide-lock' }
] as const
</script>

<template>
  <UPageSection
    id="services"
    headline="CORE SERVICES"
    title="Everything you need to publish without risk"
    description="Pick the service that matches your submission workflow and review the report before you upload anything to your institution."
    class="sec-white"
  >
    <!-- Tab buttons -->
    <div class="flex flex-wrap justify-center gap-2">
      <button
        v-for="service in services"
        :key="service.id"
        class="rounded-full border px-4 py-2 text-sm font-semibold transition duration-200"
        :class="activeId === service.id
          ? 'border-[var(--accent)] bg-[var(--accent)] text-white shadow-[0_8px_20px_rgba(37,99,235,0.25)]'
          : 'border-[var(--border)] bg-white text-[var(--text-2)] hover:border-[var(--accent)] hover:text-[var(--accent)]'"
        @click="activeId = service.id"
      >
        {{ service.shortLabel ?? service.title }}
      </button>
    </div>

    <!-- Detail panel -->
    <Transition name="svc-fade" mode="out-in">
      <UCard
        v-if="activeService"
        :key="activeService.id"
        class="mt-6 border border-[var(--border)] bg-[linear-gradient(180deg,#ffffff_0%,#f6fffb_100%)] shadow-[0_16px_40px_rgba(15,33,55,0.07)]"
      >
        <div class="flex flex-col gap-6 lg:flex-row lg:items-start">
          <div class="flex h-16 w-16 flex-none items-center justify-center rounded-2xl bg-[var(--accent-t)] text-[var(--accent-d)]">
            <UIcon :name="activeService.icon" class="h-8 w-8" />
          </div>

          <div class="flex-1">
            <div class="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-3)]">
              {{ activeService.shortLabel }}
            </div>
            <h3 class="text-2xl font-bold tracking-tight text-[var(--text)]">
              {{ activeService.title }}
            </h3>
            <p class="mt-3 text-base leading-7 text-[var(--text-2)]">
              {{ activeService.description }}
            </p>

            <ul class="mt-4 grid gap-2 sm:grid-cols-2">
              <li class="flex items-center gap-2 text-sm text-[var(--text-2)]">
                <UIcon name="i-lucide-check-circle" class="h-4 w-4 flex-none text-[var(--accent)]" />
                Non-repository scan (no public database storage)
              </li>
              <li class="flex items-center gap-2 text-sm text-[var(--text-2)]">
                <UIcon name="i-lucide-check-circle" class="h-4 w-4 flex-none text-[var(--accent)]" />
                AI detection included in the same PDF
              </li>
              <li class="flex items-center gap-2 text-sm text-[var(--text-2)]">
                <UIcon name="i-lucide-check-circle" class="h-4 w-4 flex-none text-[var(--accent)]" />
                PDF delivered to email in 30 minutes
              </li>
              <li class="flex items-center gap-2 text-sm text-[var(--text-2)]">
                <UIcon name="i-lucide-check-circle" class="h-4 w-4 flex-none text-[var(--accent)]" />
                File permanently deleted after delivery
              </li>
            </ul>

            <div class="mt-6 flex items-center gap-3">
              <span class="inline-flex items-center gap-2 rounded-full bg-[var(--accent-t)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-d)]">
                <UIcon name="i-lucide-info" class="h-3.5 w-3.5" />
                {{ activeService.hint }}
              </span>
              <NuxtLink
                to="/#pricing"
                class="text-sm font-semibold text-[var(--accent)] hover:underline"
              >
                View plans →
              </NuxtLink>
            </div>
          </div>
        </div>
      </UCard>
    </Transition>

    <!-- Stats row -->
    <div class="mt-10 grid grid-cols-2 gap-4 rounded-[1.75rem] border border-[var(--border)] bg-white px-6 py-6 shadow-[0_10px_30px_rgba(15,33,55,0.05)] sm:grid-cols-5">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="flex flex-col items-center gap-1 text-center"
      >
        <UIcon :name="stat.icon" class="mb-1 h-5 w-5 text-[var(--accent)]" />
        <div class="text-2xl font-bold tracking-tight text-[var(--text)]">{{ stat.value }}</div>
        <div class="text-xs text-[var(--text-3)]">{{ stat.label }}</div>
      </div>
    </div>
  </UPageSection>
</template>

<style scoped>
.svc-fade-enter-active,
.svc-fade-leave-active {
  transition: opacity 200ms ease, transform 200ms ease;
}
.svc-fade-enter-from { opacity: 0; transform: translateY(8px); }
.svc-fade-leave-to   { opacity: 0; transform: translateY(-8px); }
</style>
