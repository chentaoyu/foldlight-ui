import { fileURLToPath } from 'node:url'

const lan = { host: '0.0.0.0', strictPort: true }

export default {
  base: './',
  server: {
    ...lan,
    port: 5176,
    // Only the lab and its shared icon assets are needed during development.
    fs: {
      allow: [
        '.',
        '../brand/icon.svg',
        '../bin/prompt.mjs',
        '../package.json',
        '../src/icons.ts',
        '../dist/LUCIDE-LICENSE',
      ].map((path) => fileURLToPath(new URL(path, import.meta.url))),
    },
  },
  preview: { ...lan, port: 4176 },
}
