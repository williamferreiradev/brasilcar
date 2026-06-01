<template>
  <section id="depoimentos" class="py-24 bg-dark-bg relative overflow-hidden">
    <!-- Glow effect behind -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-primary-500/5 rounded-full blur-[100px] pointer-events-none"></div>
    
    <div class="container mx-auto px-4 max-w-6xl relative z-10">
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold mb-4 text-white">O que <span class="text-primary-500">Dizem</span></h2>
        <p class="text-gray-400 max-w-2xl mx-auto text-lg">A satisfação dos nossos clientes é a nossa maior recompensa.</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div v-for="(review, index) in reviews" :key="index" class="bg-dark-surface p-8 rounded-2xl border border-dark-border relative">
          <div class="flex items-center gap-1 mb-6 text-primary-500">
            <svg v-for="i in 5" :key="i" class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
          </div>
          <p class="text-gray-300 mb-6 italic leading-relaxed">"{{ review.text }}"</p>
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-primary-500/20 rounded-full flex items-center justify-center text-primary-500 font-bold text-xl">
              {{ review.name.charAt(0) }}
            </div>
            <div>
              <h4 class="text-white font-bold">{{ review.name }}</h4>
              <p class="text-sm text-gray-500">Local Guide</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const reviews = [
  { name: 'Adilson Gonçalves', text: 'Estive está semana na Brasilcar para trocar o sensor do abs que estava danificado. Já vim com o diagnóstico de outra mecânica onde não quis fazer o serviço por...' },
  { name: 'kennedy nitro', text: 'Depois de tanto bater cabeça, achei a melhor e mais honesta oficina da região, pode ir sem medo, serviço de qualidade, não é atoa que meus carros só arruma na Brasilcar' },
  { name: 'Tiago Th', text: 'Em algumas oportunidades, deixei meu carro com o Sr Maicon um excelente profissional.... cuidado, excelência e experiência com o que faz, recomendo de olhos fechados e confio no trabalho.' }
]
</script>
