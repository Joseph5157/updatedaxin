export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@nuxt/fonts', '@nuxt/icon', '@pinia/nuxt', '@nuxtjs/seo', '@vueuse/motion/nuxt'],
  components: [{ path: '~/components', pathPrefix: false }],
  css: ['~/assets/css/main.css'],
  vite: {
    optimizeDeps: {
      noDiscovery: true
    }
  },
  ogImage: {
    enabled: false
  },
  app: {
    head: {
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [{ rel: 'icon', type: 'image/png', href: '/favicon.png' }]
    }
  },
  site: {
    url: process.env.NUXT_SITE_URL || 'https://plagexpert.in',
    name: 'PlagExpert',
    description:
      'PlagExpert helps researchers review similarity reports, AI detection, and submission readiness with a privacy-first workflow.'
  }
})
