import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// GitHub Pages serves 404.html for a path with no file, such as /experience,
// so a copy of the app there lets the router show the right section.
const notFoundPage: Plugin = {
  name: 'not-found-page',
  enforce: 'post',
  generateBundle(_options, bundle) {
    const index = bundle['index.html']
    if (index?.type === 'asset') {
      this.emitFile({ type: 'asset', fileName: '404.html', source: index.source })
    }
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss(), notFoundPage],
  resolve: {
    alias: {
      '@p45hicks/site': path.resolve(__dirname, './'),
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
