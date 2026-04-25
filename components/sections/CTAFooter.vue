<script setup lang="ts">
import UPageCTA from '~/components/ui/UPageCTA.vue'

const { trackCta } = useCtaTracking()

const viewPlansLink = '/#pricing'
const chatLink = 'https://wa.me/919999999999?text=WhatsApp%20PlagExpert%20help'

const links = [
  {
    label: 'View plans',
    to: viewPlansLink,
    onClick: () =>
      trackCta({
        location: 'footer',
        label: 'View plans',
        href: viewPlansLink,
        variant: 'primary'
      })
  },
  {
    label: 'WhatsApp Us',
    to: chatLink,
    onClick: () =>
      trackCta({
        location: 'footer',
        label: 'WhatsApp Us',
        href: chatLink,
        variant: 'secondary'
      })
  }
] as const
</script>

<template>
  <UPageCTA
    title="Start your check now"
    description="Fast report, privacy-first workflow."
    :links="links"
  />
</template>
