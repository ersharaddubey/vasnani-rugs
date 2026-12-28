import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import seo from './seo-plugin.js'

export default defineConfig({
  base: process.env.VITE_BASE || '/vasnani-rugs/',
  plugins: [react(), tailwindcss(), seo(process.env.VITE_BASE || '/vasnani-rugs/')],
})
