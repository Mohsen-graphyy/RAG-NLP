// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  nitro: {
    routeRules: {
      // All requests starting with /api/ will be proxied
      '/api/**': { 
        // The '/**' at the end is important
        proxy: 'http://localhost:5000/**' 
      }
    }
  }
})