import { defineConfig } from 'vite'
import reactSwc from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { docsPlugin } from './scripts/docs-plugin.mjs'

// The docs site, devign.gr8qm.com. The library itself is built by tsup.
export default defineConfig({
  plugins: [docsPlugin(), reactSwc(), tailwindcss()],
  resolve: {
    // The site runs the source, exactly as the examples are written.
    alias: [{ find: /^devign$/, replacement: fileURLToPath(new URL('./src/index.ts', import.meta.url)) }],
  },
  server: { port: 5175 },
  build: { outDir: 'dist-site', emptyOutDir: true },
})
