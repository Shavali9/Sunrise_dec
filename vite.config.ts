import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  // Listen on all interfaces so phones/tablets on the same Wi-Fi can open the dev server (http://<your-ip>:5173).
  server: { host: true },
  plugins: [react(), tailwindcss(), viteSingleFile()],
  build: { assetsInlineLimit: 100000000 },
})
