export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: process.env.NODE_ENV !== 'production' },
  modules: [
    'motion-v/nuxt',
    '@nuxt/ui',
    '@nuxtjs/color-mode',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxtjs/seo',
    '@pinia/nuxt',
    '@vee-validate/nuxt',
    '@vueuse/nuxt'
  ],
  css: ['~/assets/css/main.css'],

  components: [
    { path: '~/components', pathPrefix: false }
  ],

  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://plagexpert.in'
    },
    authSecret: process.env.NUXT_AUTH_SECRET
  },

  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://plagexpert.in',
    name: 'PlagExpert',
    description: 'Turnitin and Drillbit similarity reports with a privacy-first workflow.'
  },

  ogImage: {
    zeroRuntime: true
  },

  sitemap: {
    zeroRuntime: true
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
        class: 'light',
        style: 'color-scheme: light'
      },
      titleTemplate: '%s | PlagExpert',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Turnitin and Drillbit similarity reports with a privacy-first workflow. We avoid unnecessary retention, keep the process confidential, and deliver reports quickly.'
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'en_IN' }
      ]
    }
  },

  nitro: {
    preset: 'node-server',
    compressPublicAssets: true,
    output: { dir: '.output' }
  },

  ui: {
    colorMode: false,
    theme: {
      colors: ['primary', 'neutral', 'success', 'warning', 'error']
    }
  },

  colorMode: {
    preference: 'light',
    fallback: 'light',
    classSuffix: ''
  },

  typescript: { strict: true, typeCheck: false }
})
