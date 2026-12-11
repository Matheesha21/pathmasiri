import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const root = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        "about-us": resolve(root, 'pages/about-us/index.html'),
        "contact-us": resolve(root, 'pages/contact-us/index.html'),
        "home": resolve(root, 'pages/home/index.html'),
        "industrial-solutions": resolve(root, 'pages/industrial-solutions/index.html'),
        "machinery-brands": resolve(root, 'pages/machinery-brands/index.html'),
        "pathmasiri-website": resolve(root, 'pages/pathmasiri-website/index.html'),
        "spare-parts-catalogue": resolve(root, 'pages/spare-parts-catalogue/index.html'),
      },
    },
  },
})
