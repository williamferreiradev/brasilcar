<template>
  <section id="servicos" class="py-24 bg-dark-surface relative">
    <div class="container mx-auto px-4 max-w-7xl">
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold mb-4 text-white">Nossos <span class="text-primary-500">Serviços</span></h2>
        <p class="text-gray-400 max-w-2xl mx-auto text-lg">Soluções completas para manter seu veículo em perfeito estado de funcionamento.</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="(service, index) in services" :key="index" class="bg-dark-bg p-8 rounded-xl border border-dark-border hover:border-primary-500/50 transition-all duration-300 group hover:shadow-[0_0_30px_rgba(230,57,70,0.15)] hover:-translate-y-1 cursor-default">
          <div class="w-14 h-14 bg-primary-500/10 rounded-lg flex items-center justify-center text-primary-500 mb-6 group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300">
            <component :is="service.icon" class="w-8 h-8" />
          </div>
          <h3 class="text-xl font-bold text-white mb-3">{{ service.title }}</h3>
          <p class="text-gray-400 text-sm leading-relaxed">{{ service.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { IconSettings, IconCar, IconCarCrash, IconBattery4, IconDroplet, IconTool, IconWindmill, IconSunOff, IconCarTurbine } from '@tabler/icons-vue'

const services = [
  { title: 'Mecânica em Geral', description: 'Diagnóstico e reparo completo de motores, suspensão e sistemas vitais do seu carro.', icon: IconSettings },
  { title: 'Alinhamento 3D', description: 'Tecnologia de ponta para garantir a estabilidade e economia de pneus com precisão milimétrica.', icon: IconCar },
  { title: 'Injeção Eletrônica', description: 'Leitura de parâmetros e correção de falhas no sistema eletrônico de injeção de combustível.', icon: IconCarTurbine },
  { title: 'Borracharia & Baterias', description: 'Reparos em pneus, balanceamento e substituição de baterias de diversas marcas.', icon: IconBattery4 },
  { title: 'Troca de Óleo', description: 'Lubrificantes de alta qualidade e filtros para prolongar a vida útil do motor.', icon: IconDroplet },
  { title: 'Freios e Suspensão', description: 'Revisão e troca de pastilhas, discos, amortecedores e molas para sua segurança.', icon: IconCarCrash },
  { title: 'Película Automotiva', description: 'Instalação de insulfilm para maior conforto térmico, segurança e estética.', icon: IconSunOff },
  { title: 'Ar Condicionado', description: 'Higienização, recarga de gás e manutenção do sistema de climatização.', icon: IconWindmill },
  { title: 'Escapamentos', description: 'Troca e reparo de silenciosos e catalisadores.', icon: IconTool },
]
</script>
