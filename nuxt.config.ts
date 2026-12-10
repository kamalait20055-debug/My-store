// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/tailwind.css'],
  tailwindcss: {
    // on fournit nous-mêmes assets/css/tailwind.css
    cssPath: '~/assets/css/tailwind.css',
  },
  app: {
    head: {
      title: 'My store',
      meta: [{ name: 'description', content: 'TP1 Nuxt 3 – boutique FakeStoreAPI' }],
    },
  },
})
