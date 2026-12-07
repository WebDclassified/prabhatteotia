import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss(), cloudflare()],
  server: {
    port: 5364,
    strictPort: false,
    // Per-process preview hostname; never committed.
    allowedHosts: process.env.PREVIEW_HOST ? [process.env.PREVIEW_HOST] : undefined,
  },
})
