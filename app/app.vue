<template>
  <div class="bg-dark-bg min-h-screen text-dark-text selection:bg-primary-500 selection:text-white">
    <!-- Navbar (Fixed) -->
    <header class="fixed top-0 w-full z-50 bg-dark-bg/80 backdrop-blur-md border-b border-dark-border transition-all duration-300" :class="{ 'py-2': scrolled, 'py-4': !scrolled }">
      <div class="container mx-auto px-4 max-w-7xl flex items-center justify-between">
        <a href="#" class="text-xl font-black text-white">
          <span class="text-primary-500">BRASILCAR</span>
        </a>
        <nav class="hidden md:flex gap-8 font-medium text-sm">
          <a href="#sobre" class="text-gray-300 hover:text-primary-500 transition-colors">Sobre</a>
          <a href="#servicos" class="text-gray-300 hover:text-primary-500 transition-colors">Serviços</a>
          <a href="#portfolio" class="text-gray-300 hover:text-primary-500 transition-colors">Portfólio</a>
          <a href="#equipe" class="text-gray-300 hover:text-primary-500 transition-colors">Equipe</a>
          <a href="#depoimentos" class="text-gray-300 hover:text-primary-500 transition-colors">Depoimentos</a>
        </nav>
        <a href="#contato" class="hidden md:flex px-5 py-2 bg-primary-500/10 text-primary-500 border border-primary-500/20 hover:bg-primary-500 hover:text-white rounded-lg font-bold transition-all items-center gap-2 text-sm">
          Fale Conosco
        </a>
      </div>
    </header>

    <main>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <TeamSection />
      <TestimonialsSection />
      <ContactSection />
    </main>

    <FooterSection />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)

const handleScroll = () => {
  scrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style>
/* Reset auto margin from default Nuxt setup if any */
body {
  margin: 0;
  padding: 0;
}
</style>
