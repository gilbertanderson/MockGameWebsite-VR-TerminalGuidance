import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'

// Static hosts such as GitHub Pages have no SPA fallback, so a refresh on /features would 404.
// Copying index.html into a folder per route lets every page load directly.
const ROUTES = ['features', 'requirements', 'demo', 'faq', 'pricing', 'community', 'gallery', 'roadmap', 'contact']
function routeCopies() {
  let outDir = 'dist'
  return {
    name: 'route-copies',
    apply: 'build' as const,
    configResolved(config: { build: { outDir: string } }) {
      outDir = path.resolve(__dirname, config.build.outDir)
    },
    closeBundle() {
      const html = fs.readFileSync(path.join(outDir, 'index.html'))
      for (const r of ROUTES) {
        fs.mkdirSync(path.join(outDir, r), { recursive: true })
        fs.writeFileSync(path.join(outDir, r, 'index.html'), html)
      }
    },
  }
}


function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

export default defineConfig({
  plugins: [
    figmaAssetResolver(),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    routeCopies(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
