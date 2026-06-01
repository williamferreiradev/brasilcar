// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'BRASILCAR Auto Center - Especialistas em Mecânica e Alinhamento 3D',
      meta: [
        { name: 'description', content: 'BRASILCAR Auto Center no Novo Gama. Oferecemos mecânica em geral, alinhamento 3D, injeção eletrônica, borracharia, baterias, troca de óleo e muito mais.' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Outfit:wght@400;600;800&display=swap' }
      ]
    }
  }
})
