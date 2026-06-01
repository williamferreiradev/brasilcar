<template>
  <section id="contato" class="py-24 bg-dark-surface border-t border-dark-border">
    <div class="container mx-auto px-4 max-w-5xl">
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold mb-4 text-white">Entre em <span class="text-primary-500">Contato</span></h2>
        <p class="text-gray-400 max-w-2xl mx-auto text-lg">Estamos prontos para atender você. Faça-nos uma visita ou chame no WhatsApp.</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div class="space-y-8">
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 bg-primary-500/10 rounded-lg flex items-center justify-center text-primary-500 shrink-0">
              <IconMapPin class="w-6 h-6" />
            </div>
            <div>
              <h4 class="text-white font-bold text-lg mb-1">Endereço</h4>
              <p class="text-gray-400">Quadra 472 - Lote 05 - Parque Estrela Dalva<br/>Novo Gama - GO, 72860-418</p>
            </div>
          </div>
          
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 bg-primary-500/10 rounded-lg flex items-center justify-center text-primary-500 shrink-0">
              <IconBrandWhatsapp class="w-6 h-6" />
            </div>
            <div>
              <h4 class="text-white font-bold text-lg mb-1">Telefone / WhatsApp</h4>
              <p class="text-gray-400 text-lg">(61) 9815-2294</p>
              <p class="text-gray-400 text-lg">(61) 98191-9853</p>
            </div>
          </div>
          
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 bg-primary-500/10 rounded-lg flex items-center justify-center text-primary-500 shrink-0">
              <IconClock class="w-6 h-6" />
            </div>
            <div>
              <h4 class="text-white font-bold text-lg mb-1">Horário de Funcionamento</h4>
              <p class="text-gray-400">Segunda a Sexta: 08:00 às 18:00</p>
              <p class="text-gray-400">Sábado: 08:00 às 12:00</p>
            </div>
          </div>
          
          <div class="pt-6">
            <a href="https://wa.me/5561998152294" target="_blank" class="inline-flex items-center gap-2 px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-lg transition-all duration-300 shadow-glow">
              <IconBrandWhatsapp class="w-5 h-5" />
              Chamar no WhatsApp
            </a>
          </div>
        </div>
        
        <div class="h-96 rounded-2xl overflow-hidden border border-dark-border relative group">
          <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop" alt="Localização" class="w-full h-full object-cover opacity-50 group-hover:opacity-40 transition-opacity" />
          <div class="absolute inset-0 flex items-center justify-center">
            <a href="https://maps.google.com/?q=BRASILCAR+Auto+Center+Novo+Gama" target="_blank" class="px-6 py-3 bg-dark-bg/80 backdrop-blur-sm border border-dark-border hover:border-primary-500 text-white font-bold rounded-lg transition-all flex items-center gap-2 hover:scale-105">
              <IconMapPin class="w-5 h-5 text-primary-500" />
              Ver no Google Maps
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { IconMapPin, IconBrandWhatsapp, IconClock } from '@tabler/icons-vue'
</script>
