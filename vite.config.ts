import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { v4wp } from '@kucrut/vite-for-wp'
import { wordpressReactGlobals } from './wordpress-react-globals.config'

export default defineConfig({
  server: {
    port: 5181,
    strictPort: true,
  },
  plugins: [
    wordpressReactGlobals(),
    v4wp({
      input: 'src/main.tsx',
      outDir: 'dist',
    }),
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
