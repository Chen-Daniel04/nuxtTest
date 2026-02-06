// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  app: {
    head: {
      title: 'nuxtTest',
      meta: [
        { name: 'description', content: 'Nuxt 3 Testing Project' }
      ],
      link: [
        { rel: 'stylesheet', href: "https://fonts.googleapis.com/icon?family=Material+Icons" }
      ] 
    }
  },
  runtimeConfig: {
    currencyKey: process.env.CURRENCY_API_KEY
  }
})
