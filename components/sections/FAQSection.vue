<script setup lang="ts">
import UPageSection from '~/components/ui/UPageSection.vue'

type FaqItem = {
  question: string
  answer: string
}

const props = defineProps<{
  items: FaqItem[]
}>()

const route = useRoute()

const openIndex = ref<number | null>(null)

const parseQuestionFromHash = (hash: string | undefined | null) => {
  if (!hash) return null

  const match = hash.match(/^#faq\?question=(\d+)$/)
  if (!match) return null

  const index = Number(match[1]) - 1
  return Number.isInteger(index) && index >= 0 && index < props.items.length ? index : null
}

const buildHash = (index: number | null) => {
  if (index === null) return '#faq'
  return `#faq?question=${index + 1}`
}

const updateHash = (index: number | null) => {
  if (!import.meta.client) return

  const baseUrl = route.fullPath.replace(/#.*$/, '')
  const nextUrl = `${baseUrl}${buildHash(index)}`

  if (window.location.pathname + window.location.search + window.location.hash !== nextUrl) {
    window.history.replaceState(window.history.state, '', nextUrl)
  }
}

const scrollToFaq = () => {
  if (!import.meta.client) return

  document.getElementById('faq')?.scrollIntoView({ block: 'start' })
}

const setOpenIndex = (index: number | null) => {
  openIndex.value = index
  updateHash(index)
}

watch(
  () => route.hash,
  (hash) => {
    const index = parseQuestionFromHash(hash)

    if (index !== null) {
      openIndex.value = index
      if (import.meta.client) {
        scrollToFaq()
      }
      return
    }

    if (!hash || hash === '#faq') {
      openIndex.value = null
    }
  },
  { immediate: true }
)

onMounted(() => {
  const index = parseQuestionFromHash(route.hash)
  if (index !== null) {
    openIndex.value = index
    scrollToFaq()
  }
})

useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: props.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer
          }
        }))
      })
    }
  ]
}))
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
      <div class="space-y-4 rounded-[2rem] border border-[var(--border)] bg-white p-3 shadow-[0_10px_30px_rgba(15,33,55,0.05)] dark:border-slate-800 dark:bg-slate-900 sm:p-4">
        <UCollapsible
          v-for="(item, index) in items"
          :key="item.question"
          :open="openIndex === index"
          :unmount-on-hide="false"
          class="overflow-hidden rounded-[1.4rem] border border-[var(--border)] bg-white/90 transition duration-300 dark:border-slate-800 dark:bg-slate-950/60"
          @update:open="(next) => (next ? setOpenIndex(index) : openIndex === index ? setOpenIndex(null) : null)"
        >
          <template #default="{ open }">
            <button
              type="button"
              class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition duration-300 hover:bg-[var(--accent-t)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950"
              :aria-expanded="open"
              :aria-controls="`faq-answer-${index}`"
            >
              <span class="text-base font-semibold tracking-tight text-[var(--text)] sm:text-lg">
                {{ item.question }}
              </span>

              <span
                class="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border border-[var(--border)] bg-white text-[var(--accent)] shadow-[0_8px_18px_rgba(15,33,55,0.05)] transition duration-300 dark:border-slate-700 dark:bg-slate-950"
                :class="open ? 'rotate-180' : 'rotate-0'"
                aria-hidden="true"
              >
                <AppIcon :name="open ? 'minus' : 'plus'" class="h-4 w-4 transition duration-300" />
              </span>
            </button>
          </template>

          <template #content>
            <div :id="`faq-answer-${index}`" class="px-5 pb-5 pt-0">
              <div class="rounded-[1.1rem] bg-[var(--accent-t)]/60 px-4 py-4 text-sm leading-7 text-[var(--text-2)] dark:bg-slate-900/70 dark:text-slate-300">
                {{ item.answer }}
              </div>
            </div>
          </template>
        </UCollapsible>
      </div>
    </div>
  </UPageSection>
</template>
