import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      devOptions: { enabled: true },
      includeAssets: ['icons/*.{ico,png}', 'images/íncone PWA/apple-touch-icon-180.jpeg'],
      manifest: {
        name: 'Decus',
        short_name: 'Decus',
        description: 'Decus - Moda, beleza e autocuidado. Complete o brilho que é seu.',
        theme_color: '#C9A96E',
        background_color: '#F5F0EB',
        display: 'standalone',
        orientation: 'portrait-primary',
        lang: 'pt-BR',
        start_url: '/',
        scope: '/',
        id: '/',
        categories: ['shopping', 'beauty', 'lifestyle'],
        display_override: ['standalone', 'browser'],
        edge_side_panel: { preferred_width: 380 },
        icons: [
          { src: '/icons/decus-icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: '/icons/decus-icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: '/icons/decus-icon-maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
          { src: '/icons/decus-icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ],
        screenshots: [
          {
            src: '/images/carousel/decus-carrosel01 (1).png',
            sizes: '1080x1920',
            type: 'image/png',
            form_factor: 'narrow',
            label: 'Decus - tela inicial'
          }
        ]
      },
      workbox: {
        cleanupOutdatedCaches: true,
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webp}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/api/],
        runtimeCaching: [
          {
            urlPattern: /\.(?:png|jpg|jpeg|svg|gif|webp)$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'decus-images-v2',
              expiration: { maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'decus-google-fonts-v2',
              expiration: { maxEntries: 5, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
        ],
      },
    })
  ],
  resolve: {
    alias: {
      '@': '/src'
    }
  }
})
