import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/** GitHub Pages serves project sites at /<repo-name>/; CI sets GITHUB_REPOSITORY. */
function productionBase(): string {
  const full = process.env.GITHUB_REPOSITORY
  if (!full) return '/'
  const name = full.split('/')[1]?.toLowerCase()
  return name ? `/${name}/` : '/'
}

export default defineConfig(({ mode }) => ({
  base: mode === 'production' && process.env.GITHUB_REPOSITORY ? productionBase() : '/',
  plugins: [react(), tailwindcss()],
}))
