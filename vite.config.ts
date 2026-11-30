import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// The deploy workflow sets VITE_BASE to "/<repo-name>/" (e.g. "/Resolve/") so the
// built JS, CSS and images resolve correctly on GitHub Pages. Locally it is "/".
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
  test: { environment: 'jsdom', setupFiles: './src/test/setup.ts', clearMocks: true, exclude: ['e2e/**', 'node_modules/**'] },
})
