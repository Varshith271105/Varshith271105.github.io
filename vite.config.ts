import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// link previews need a full address; Vercel provides the live domain while building
const site = process.env.VERCEL_PROJECT_PRODUCTION_URL

export default defineConfig({
  plugins: [
    react(),
    { name: 'full-preview-image', transformIndexHtml: (html: string) => (site ? html.replaceAll('"/og.png"', `"https://${site}/og.png"`) : html) },
  ],
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules/three') || id.includes('@react-three')) return 'three'
          return undefined
        },
      },
    },
  },
})
