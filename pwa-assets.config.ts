import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config'

// PNG icons (favicon, apple-touch, PWA, maskable) are generated from public/favicon.svg at build time.
export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: {
    ...minimal2023Preset,
    maskable: { ...minimal2023Preset.maskable, resizeOptions: { background: '#fff8f0' } },
    apple: { ...minimal2023Preset.apple, resizeOptions: { background: '#fff8f0' } },
  },
  images: ['public/favicon.svg'],
})
