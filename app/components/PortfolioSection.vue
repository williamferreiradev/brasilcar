<template>
  <section id="portfolio" class="py-20 bg-dark-bg">
    <div class="container mx-auto px-4 max-w-7xl">
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold mb-4 text-white">Nosso <span class="text-primary-500">Portfólio</span></h2>
        <p class="text-gray-400 max-w-2xl mx-auto text-lg">Confira a estrutura e a qualidade do nosso espaço e dos serviços prestados.</p>
      </div>
      
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div v-for="(image, index) in images" :key="index" class="relative group overflow-hidden rounded-xl h-64 cursor-pointer">
          <img :src="image.url" :alt="image.alt" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <div class="absolute inset-0 bg-gradient-to-t from-dark-bg/90 via-dark-bg/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
            <h3 class="text-white font-bold text-lg mb-1">{{ image.title }}</h3>
            <p class="text-primary-500 text-sm font-medium">{{ image.category }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const images = [
  { url: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?q=80&w=800&auto=format&fit=crop', alt: 'Alinhamento', title: 'Alinhamento 3D', category: 'Tecnologia' },
  { url: 'https://images.unsplash.com/photo-1579601362793-78c232f6a7eb?q=80&w=800&auto=format&fit=crop', alt: 'Mecânica', title: 'Revisão Completa', category: 'Mecânica' },
  { url: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=800&auto=format&fit=crop', alt: 'Oficina', title: 'Estrutura Completa', category: 'Espaço' },
  { url: 'https://images.unsplash.com/photo-1632733711679-529326f6db12?q=80&w=800&auto=format&fit=crop', alt: 'Baterias', title: 'Troca de Peças', category: 'Manutenção' },
  { url: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop', alt: 'Pneus', title: 'Borracharia', category: 'Pneus' },
  { url: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?q=80&w=800&auto=format&fit=crop', alt: 'Motor', title: 'Injeção Eletrônica', category: 'Diagnóstico' }
]
</script>
