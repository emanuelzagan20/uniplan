import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative asset paths work on GitHub Pages project sites, as in the course material.
  base: '',
  plugins: [vue({ features: { optionsAPI: false } }), tailwindcss()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    watch: { usePolling: true },
  },
})
