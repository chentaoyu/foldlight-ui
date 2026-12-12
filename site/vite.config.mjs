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
      { find: '@chentaoyu/foldlight-ui/studio', replacement: source('dist/studio.js') },
      { find: '@chentaoyu/foldlight-ui/icons', replacement: source('dist/icons.js') },
      { find: '@chentaoyu/foldlight-ui/react', replacement: source('dist/react.js') },
      { find: '@chentaoyu/foldlight-ui/style.css', replacement: source('dist/style.css') },
    ],
  },
})
