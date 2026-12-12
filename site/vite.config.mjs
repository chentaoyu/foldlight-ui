import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
const source = (path) => fileURLToPath(new URL('../' + path, import.meta.url))
export default defineConfig({
  base: './',
  build: { modulePreload: false },
  optimizeDeps: { include: ['lucide-react'] },
  esbuild: { jsx: 'automatic' },
  server: { fs: { allow: [source('')] } },
  resolve: {
    alias: [
      { find: '@foldlight/ui/live', replacement: source('dist/live.js') },
      { find: '@foldlight/ui/animation', replacement: source('dist/animation.js') },
      { find: '@foldlight/ui/effects', replacement: source('dist/effects.js') },
      { find: '@foldlight/ui/particles', replacement: source('dist/particles.js') },
      { find: '@foldlight/ui/canvas', replacement: source('dist/canvas.js') },
      { find: '@foldlight/ui/studio', replacement: source('dist/studio.js') },
      { find: '@foldlight/ui/icons', replacement: source('dist/icons.js') },
      { find: '@foldlight/ui/react', replacement: source('dist/react.js') },
      { find: '@foldlight/ui/style.css', replacement: source('dist/style.css') },
    ],
  },
})
