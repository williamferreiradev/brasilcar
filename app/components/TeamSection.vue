<template>
  <section id="equipe" class="py-20 bg-dark-surface">
    <div class="container mx-auto px-4 max-w-6xl">
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold mb-4 text-white">Nossa <span class="text-primary-500">Equipe</span></h2>
        <p class="text-gray-400 max-w-2xl mx-auto text-lg">Profissionais altamente qualificados cuidando do seu carro como se fosse nosso.</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div v-for="(member, index) in team" :key="index" class="bg-dark-bg rounded-2xl overflow-hidden border border-dark-border hover:border-primary-500/50 transition-all duration-300 group">
          <div class="h-64 overflow-hidden relative">
             <img :src="member.image" :alt="member.name" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
             <div class="absolute inset-0 bg-dark-bg/20 group-hover:bg-transparent transition-colors duration-300"></div>
          </div>
          <div class="p-6 text-center">
            <h3 class="text-xl font-bold text-white mb-1">{{ member.name }}</h3>
            <p class="text-primary-500 font-medium text-sm">{{ member.role }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const team = [
  { name: 'Maicon', role: 'Gerente & Especialista Chefe', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop' },
  { name: 'Ricardo', role: 'Técnico em Alinhamento', image: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?q=80&w=600&auto=format&fit=crop' },
  { name: 'Carlos', role: 'Mecânico Geral', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop' }
]
</script>
