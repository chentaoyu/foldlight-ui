import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
const source = (path) => fileURLToPath(new URL('../' + path, import.meta.url))
export default defineConfig({
  base: './',
  optimizeDeps: { include: ['lucide-react'] },
  esbuild: { jsx: 'automatic' },
  server: { fs: { allow: [source('')] } },
  resolve: {
    alias: [
      { find: '@foldlight/ui/studio', replacement: source('dist/studio.js') },
      { find: '@foldlight/ui/icons', replacement: source('dist/icons.js') },
      { find: '@foldlight/ui/react', replacement: source('dist/react.js') },
      { find: '@foldlight/ui/style.css', replacement: source('dist/style.css') },
    ],
  },
})
