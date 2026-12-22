import { MUSE_RECORDED_FILES } from './src/audio/recordedFiles';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import { writeLauncherAssets } from './scripts/launcher-assets.mjs';

writeLauncherAssets();

export default defineConfig({
  base: './',
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'icon.svg',
        'icon-maskable.svg',
        'icon-monochrome.svg',
        'lea-apple-touch.png',
        'lea-launcher-192.png',
        'lea-launcher-512.png',
        'lea-launcher-maskable-512.png',
        'lea-launcher-monochrome-512.png',
      ],
      manifest: {
        id: './',
        name: 'LEA — Aprender a leer, escribir y contar jugando',
        short_name: 'LEA',
        description: 'Aventura educativa interactiva en español latino para aprender a leer, escribir, contar, sumar y restar jugando.',
        theme_color: '#000000',
        background_color: '#000000',
        display: 'fullscreen',
        orientation: 'landscape',
        start_url: './',
        scope: './',
        lang: 'es-MX',
        icons: [
          {
            src: 'lea-launcher-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'lea-launcher-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'lea-launcher-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
          {
            src: 'lea-launcher-monochrome-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'monochrome',
          },
        ],
      },
      workbox: {
        cleanupOutdatedCaches: true,
        globPatterns: ['**/*.{js,css,html,ico,png,svg,jpg,webp,woff,woff2}'],
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: /\/audio\/femenina-natural\/.+\.mp3$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'lea-voice-femenina-v4',
              rangeRequests: true,
              expiration: {
                maxEntries: Math.max(750,MUSE_RECORDED_FILES.size+100),
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: /\/audio\/masculina\/.+\.mp3$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'lea-voice-masculina-v4',
              rangeRequests: true,
              expiration: {
                maxEntries: Math.max(750,MUSE_RECORDED_FILES.size+100),
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'gstatic-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
      devOptions: {
        enabled: true,
        type: 'module',
      },
    }),
  ],
});
