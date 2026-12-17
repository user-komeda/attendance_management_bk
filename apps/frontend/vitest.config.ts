/* eslint-disable @typescript-eslint/no-explicit-any */

import { resolve } from 'node:path'

import solid from '@solidjs/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import { fileRoutes } from 'filesystem-routing/vite'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [tailwindcss(), solid() as any, fileRoutes({ httpMethods: true })],
  resolve: {
    preserveSymlinks: true,
    conditions: ['development', 'browser'],
    alias: {
      '~': resolve(__dirname, './src'),
      'server-only': resolve(__dirname, './src/test/serverOnlyStub.ts'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    exclude: ['tests', 'node_modules'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/app.tsx',
        'src/global.d.ts',
        'src/types',
        'src/components/ui/**',
        'src/schema/apiTypes.ts',
        'src/schema/api/**',
        'src/components/table/type/type.ts',
        'src/hooks/contentApi/types/**',
      ],
      thresholds: {
        perFile: true,
        functions: 95,
        branches: 95,
        statements: 95,
        lines: 95,
      },
    },
    server: {
      deps: {
        inline: ['@solidjs/router', 'solid-js', 'valibot'],
      },
    },
  },
})
