import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/vasnani-rugs/',
  plugins: [react(), tailwindcss()],
})
