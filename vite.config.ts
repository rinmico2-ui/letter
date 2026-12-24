import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative base so the built site works from any GitHub Pages subpath
  // (e.g. https://rinmico2-ui.github.io/letter/) as well as locally.
  base: './',
  plugins: [react(), tailwindcss()],
})
