<template>
  <footer class="bg-dark-bg border-t border-dark-border py-12">
    <div class="container mx-auto px-4 max-w-7xl">
      <div class="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 class="text-2xl font-extrabold text-white tracking-tight text-center md:text-left">
            <span class="text-primary-500">BRASILCAR</span> Auto Center
          </h2>
          <p class="text-gray-500 mt-2 text-sm text-center md:text-left">O cuidado que o seu carro merece.</p>
        </div>
        
        <div class="flex gap-6 text-sm font-medium">
          <a href="#sobre" class="text-gray-400 hover:text-primary-500 transition-colors">Sobre</a>
          <a href="#servicos" class="text-gray-400 hover:text-primary-500 transition-colors">Serviços</a>
          <a href="#portfolio" class="text-gray-400 hover:text-primary-500 transition-colors">Portfólio</a>
          <a href="#contato" class="text-gray-400 hover:text-primary-500 transition-colors">Contato</a>
        </div>
        
        <div class="flex gap-4">
          <a href="#" class="w-10 h-10 rounded-full bg-dark-surface border border-dark-border flex items-center justify-center text-gray-400 hover:text-primary-500 hover:border-primary-500 transition-all">
            <IconBrandInstagram class="w-5 h-5" />
          </a>
          <a href="#" class="w-10 h-10 rounded-full bg-dark-surface border border-dark-border flex items-center justify-center text-gray-400 hover:text-primary-500 hover:border-primary-500 transition-all">
            <IconBrandFacebook class="w-5 h-5" />
          </a>
        </div>
      </div>
      
      <div class="mt-12 pt-8 border-t border-dark-border text-center text-gray-600 text-sm">
        <p>&copy; {{ new Date().getFullYear() }} BRASILCAR Auto Center. Todos os direitos reservados.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { IconBrandInstagram, IconBrandFacebook } from '@tabler/icons-vue'
</script>
