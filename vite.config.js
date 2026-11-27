import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves the site under /youssef-hany-portfolio/, while Vercel
// (and local dev) serve it from the root. Vercel sets VERCEL=1 during builds.
const base = process.env.VERCEL ? '/' : '/youssef-hany-portfolio/'

export default defineConfig({
  plugins: [react()],
  base,
})
