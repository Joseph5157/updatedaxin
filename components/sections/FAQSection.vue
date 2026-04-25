<script setup lang="ts">
type FaqItem = {
  question: string
  answer: string
}

const props = defineProps<{
  items: FaqItem[]
}>()

const accordionItems = computed(() =>
  props.items.map((item) => ({
    label: item.question,
    content: item.answer
  }))
)
</script>

<template>
  <UPageSection
    id="faq"
    headline="ASSURANCE"
    title="Common questions"
    description="Clear answers to the questions students and researchers usually ask before ordering a report."
    class="sec-warm"
  >
    <div class="mx-auto max-w-3xl">
      <UAccordion
        :items="accordionItems"
        class="rounded-[2rem] border border-[var(--border)] bg-white shadow-[0_10px_30px_rgba(15,33,55,0.05)]"
      />
    </div>
  </UPageSection>
</template>
