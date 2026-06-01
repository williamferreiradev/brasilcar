import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  content: [
    './app/components/**/*.{js,vue,ts}',
    './app/layouts/**/*.vue',
    './app/pages/**/*.vue',
    './app/plugins/**/*.{js,ts}',
    './app/app.vue',
    './app/error.vue'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#E63946',
          500: '#E63946',
          600: '#D62828',
          glow: 'rgba(230, 57, 70, 0.4)'
        },
        dark: {
          bg: '#050505',
          surface: '#121212',
          border: '#1F1F1F',
          text: '#F3F4F6',
          muted: '#9CA3AF'
        }
      },
      boxShadow: {
        'glow': '0 0 20px rgba(230, 57, 70, 0.4)',
      }
    }
  }
}
