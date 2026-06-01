<template>
  <section id="sobre" class="py-20 bg-dark-bg">
    <div class="container mx-auto px-4 max-w-6xl">
      <div class="flex flex-col md:flex-row gap-12 items-center">
        <div class="md:w-1/2">
          <div class="relative rounded-2xl overflow-hidden border border-dark-border group">
            <img src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1000&auto=format&fit=crop" alt="Oficina BRASILCAR" class="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105" />
            <div class="absolute inset-0 border-2 border-primary-500/0 group-hover:border-primary-500/50 transition-colors duration-500 rounded-2xl pointer-events-none"></div>
          </div>
        </div>
        <div class="md:w-1/2">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 text-primary-500 font-medium text-sm mb-6 border border-primary-500/20">
            <span class="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></span>
            Sobre a Empresa
          </div>
          <h2 class="text-4xl md:text-5xl font-bold mb-6 text-white">Honestidade e Qualidade <span class="text-primary-500">Garantida</span>.</h2>
          <p class="text-gray-400 text-lg mb-6 leading-relaxed">
            Localizada no Novo Gama, a BRASILCAR Auto Center é a sua oficina de confiança. Nossa missão é entregar serviços automotivos com total transparência e excelência, garantindo a sua segurança na estrada.
          </p>
          <p class="text-gray-400 text-lg mb-8 leading-relaxed">
            Nós entendemos a importância do seu veículo. Por isso, aliamos tecnologia de ponta, como nosso Alinhamento 3D, com a experiência e dedicação da nossa equipe. Não somos apenas mecânicos, somos parceiros do seu carro.
          </p>
          <div class="grid grid-cols-2 gap-6">
            <div class="flex flex-col">
              <span class="text-4xl font-black text-primary-500 mb-2">4.8<span class="text-xl">/5</span></span>
              <span class="text-sm text-gray-500 font-medium uppercase tracking-wider">Avaliação Google</span>
            </div>
            <div class="flex flex-col">
              <span class="text-4xl font-black text-primary-500 mb-2">+1000</span>
              <span class="text-sm text-gray-500 font-medium uppercase tracking-wider">Clientes Satisfeitos</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
