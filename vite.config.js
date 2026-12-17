import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Dosya yolları göreli olsun: GitHub Pages'te alt klasörde de çalışır
  base: './',
})
