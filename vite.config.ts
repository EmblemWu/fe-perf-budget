import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'

const analyze = process.env.ANALYZE === 'true'

export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? '/',
  plugins: [
    react(),
    visualizer({
      filename: 'artifacts/bundle/stats.html',
      template: 'treemap',
      gzipSize: true,
      brotliSize: true,
      emitFile: false,
    }),
    analyze &&
      visualizer({
        filename: 'artifacts/bundle/stats.json',
        template: 'raw-data',
        gzipSize: true,
        brotliSize: true,
        emitFile: false,
      }),
  ].filter(Boolean),
})
