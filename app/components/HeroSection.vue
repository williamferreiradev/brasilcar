<template>
  <section class="relative h-screen flex items-center justify-center overflow-hidden">
    <!-- Background Image with Overlay -->
    <div class="absolute inset-0 z-0">
      <img src="/images/hero-bg.png" alt="Auto Center Background" class="w-full h-full object-cover opacity-40" />
      <div class="absolute inset-0 bg-gradient-to-b from-dark-bg/90 via-dark-bg/60 to-dark-bg"></div>
    </div>
    
    <!-- Content -->
    <div class="relative z-10 text-center px-4 max-w-4xl mx-auto">
      <h1 class="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
        <span class="text-primary-500 text-glow">BRASILCAR</span> Auto Center
      </h1>
      <p class="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto">
        Especialistas em mecânica geral, alinhamento 3D e cuidado completo com o seu veículo no Novo Gama.
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="#contato" class="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-lg transition-all duration-300 transform hover:-translate-y-1 shadow-glow flex items-center justify-center gap-2">
          Agendar Serviço
        </a>
        <a href="#servicos" class="px-8 py-4 bg-dark-surface border border-dark-border hover:border-primary-500 text-white font-bold rounded-lg transition-all duration-300 flex items-center justify-center">
          Nossos Serviços
        </a>
      </div>
    </div>
  </section>
</template>
