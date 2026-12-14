import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/Plans/',
  server: {
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
  plugins: [
    VitePWA({
      // New versions install in the background and take over on the next visit (no store update needed)
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['favicon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'],
      manifest: {
        id: '/Plans/',
        name: 'Mylo: your personal space',
        short_name: 'Mylo',
        description: 'Plan your day, build habits and grow, one calm step at a time.',
        start_url: '/Plans/',
        scope: '/Plans/',
        display: 'standalone',
        orientation: 'any',
        background_color: '#f4f6f1',
        theme_color: '#f4f6f1',
        lang: 'en',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        navigateFallback: '/Plans/index.html',
        navigateFallbackDenylist: [/^\/api\//],
        // Account data and sync always go to the network; never serve stale API answers
        runtimeCaching: [
          { urlPattern: /\/api\//, handler: 'NetworkOnly' },
        ],
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
      },
      devOptions: { enabled: false },
    }),
  ],
})
