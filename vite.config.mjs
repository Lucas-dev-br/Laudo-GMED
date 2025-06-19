import { defineConfig } from 'vite'
import laravel from 'laravel-vite-plugin'
import react from '@vitejs/plugin-react'
import tailwindcss from 'tailwindcss'

export default defineConfig({
  plugins: [
    laravel({
      input: ['resources/js/app.tsx'], // ou .jsx se ainda estiver com JS
      refresh: true,
    }),
    react(),
    tailwindcss(),
  ],
})
