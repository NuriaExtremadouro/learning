import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vitest/config'

// GitHub Pages serves the app from https://nuriaextremadouro.github.io/learning/ (docs/DECISIONS.md D24).
const base = '/learning/'

const pwa = VitePWA({
  // A new version installs itself in the background and is used on the next visit.
  registerType: 'autoUpdate',
  // Icons and their <link> tags come from pwa-assets.config.ts.
  pwaAssets: { config: true, overrideManifestIcons: true },
  manifest: {
    name: 'Aprende japonés',
    short_name: 'Japonés',
    description: 'Gramática, vocabulario y práctica de escritura en japonés.',
    lang: 'es',
    start_url: base,
    scope: base,
    display: 'standalone',
    theme_color: '#fff8f0',
    background_color: '#fff8f0',
  },
  workbox: {
    // All content is bundled, so caching the build makes the whole app work offline.
    globPatterns: ['**/*.{js,css,html,svg,png,ico,webmanifest}'],
    // Any route (e.g. /vocabulary/n5-food) opens the app shell, online or offline.
    navigateFallback: `${base}index.html`,
  },
})

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), ...(process.env.VITEST ? [] : [pwa])],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
})
