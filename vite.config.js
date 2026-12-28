import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import seo from './seo-plugin.js'

// Vercel / same-origin: set VITE_BASE=/
// GitHub Pages: default /vasnani-rugs/
const base = process.env.VITE_BASE || '/vasnani-rugs/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), seo(base)],
})
