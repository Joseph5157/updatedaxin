<script setup lang="ts">
const { industryTabs } = usePricing()

const colors = [
  'bg-yellow-50 border-yellow-200',
  'bg-blue-50 border-blue-200',
  'bg-green-50 border-green-200',
  'bg-purple-50 border-purple-200',
  'bg-rose-50 border-rose-200'
] as const
</script>

<template>
  <section id="industries" class="bg-white py-16">
    <UContainer>
      <div class="mb-10 text-center">
        <p class="section-kicker mb-3">WHO USES PLAGEXPERT</p>
        <h2 class="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Trusted across every stage of academic research
        </h2>
        <p class="mx-auto mt-4 max-w-xl text-lg text-slate-600">
          From individual scholars to departments — get the right report for your submission workflow.
        </p>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div
          v-for="(tab, i) in industryTabs"
          :key="tab.id"
          class="rounded-2xl border p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(15,33,55,0.08)]"
          :class="colors[i % colors.length]"
        >
          <div class="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
            {{ tab.shortLabel }}
          </div>
          <h3 class="mb-3 text-lg font-bold text-slate-950">{{ tab.title }}</h3>
          <p
            v-for="line in tab.description"
            :key="line"
            class="mb-2 text-sm leading-7 text-slate-700"
          >
            {{ line }}
          </p>

          <div class="mt-4 rounded-xl border border-white/60 bg-white/70 p-4 backdrop-blur">
            <div class="text-xs font-semibold uppercase tracking-wide text-slate-500">{{ tab.label }}</div>
            <div class="mt-1 text-3xl font-black tracking-tight text-slate-950">{{ tab.value }}</div>
            <div class="mt-1 text-xs leading-5 text-slate-600">{{ tab.stat }}</div>
          </div>

          <div class="mt-4 flex flex-wrap gap-2">
            <span
              v-for="tag in tab.tags"
              :key="tag"
              class="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-[var(--accent)]"
            >
              {{ tag }}
            </span>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>
