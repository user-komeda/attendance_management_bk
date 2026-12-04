import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import solid from '@solidjs/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import { fileRoutes } from 'filesystem-routing/vite'
import { defineConfig } from 'vite'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

export default defineConfig({
  plugins: [
    tailwindcss(),
    solid({
      start: { app: './src/app.tsx', middleware: './src/middleware.ts' },
      ssr: true,
      extensions: ['.jsx', '.tsx'],
    }),
    fileRoutes({ httpMethods: true }),
  ],
  resolve: {
    alias: {
      '~': resolve(__dirname, './src'),
    },
  },
  ssr: {
    noExternal: ['@lucide/solid'],
  },
  optimizeDeps: {
    include: [
      '@jridgewell/resolve-uri',
      '@jridgewell/sourcemap-codec',
      '@jridgewell/trace-mapping',
    ],
  },
})
