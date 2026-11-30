import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// BASE_PATH is set by the GitHub Pages workflow ("/<repo>/").
// Locally, and on Vercel or Netlify, the site is served from "/".
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 1000,
    // Three.js is only imported by the lazy Scene chunk, so the page text
    // paints before WebGL code downloads.
  },
})
