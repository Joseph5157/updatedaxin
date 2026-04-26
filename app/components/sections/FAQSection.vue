<script setup lang="ts">
const { faqItems } = usePricing()

const accordionItems = computed(() =>
  faqItems.map(item => ({
    label: item.question,
    content: item.answer
  }))
)
</script>

<template>
  <section id="faq" class="bg-[var(--bg-warm)] py-16">
    <UContainer>
      <div class="mb-10 text-center">
        <p class="section-kicker mb-3">FAQ</p>
        <h2 class="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Quick answers
        </h2>
        <p class="mx-auto mt-4 max-w-xl text-lg text-slate-600">
          Clear answers to the questions students and researchers usually ask before ordering a report.
        </p>
      </div>

      <div class="mx-auto max-w-3xl">
        <UAccordion
          :items="accordionItems"
          type="single"
          collapsible
          class="space-y-3"
        >
          <template #default="{ item, open }">
            <div class="overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-sm transition duration-200 hover:border-[var(--accent)]/40">
              <button
                class="flex w-full items-center justify-between px-6 py-4 text-left font-semibold text-slate-950"
              >
                {{ item.label }}
                <UIcon
                  :name="open ? 'i-lucide-minus' : 'i-lucide-plus'"
                  class="h-4 w-4 flex-none text-slate-400"
                />
              </button>
              <div v-if="open" class="px-6 pb-5 text-sm leading-7 text-slate-600">
                {{ item.content }}
              </div>
            </div>
          </template>
        </UAccordion>
      </div>
    </UContainer>
  </section>
</template>
