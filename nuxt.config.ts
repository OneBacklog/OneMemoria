import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: process.env.NODE_ENV !== 'production' },

  app: {
    head: {
      title: 'OneMemoria',
      meta: [{ name: 'theme-color', content: '#3b4252' }],
      link: [
        { rel: 'manifest', href: '/manifest.json' },
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', href: '/icon.svg', type: 'image/svg+xml', sizes: 'any' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
  },

  modules: ['@vite-pwa/nuxt'],

  vite: {
    optimizeDeps: {
      include: [
        '@vue/devtools-core',
        '@vue/devtools-kit',
        'workbox-window',
        'nanoid',
      ]
    },
    plugins: [tailwindcss()],
  },

  css: ['~/assets/css/main.css'],

  pwa: {
    registerType: 'autoUpdate',
    manifestFilename: 'manifest.json',
    manifest: {
      name: 'OneMemoria',
      short_name: 'OneMemoria',
      description: 'Personal Note-Taking App',
      theme_color: '#3b4252',
      background_color: '#3b4252',
      display: 'standalone',
      start_url: '/',
      orientation: 'portrait',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon.png', sizes: '512x512', type: 'image/png' },
        { src: '/icon-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    workbox: {
      // Off: pages are rendered per session. It must be '' because @vite-pwa/nuxt replaces null with '/'
      // in development, and then serves a saved copy of '/' (e.g. the login redirect) on every refresh.
      navigateFallback: '',
      globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
      disableDevLogs: true,
      navigationPreload: false,
      runtimeCaching: [
        {
          urlPattern: ({ request }) => request.mode === 'navigate',
          handler: 'NetworkFirst',
          options: {
            cacheName: 'pages',
            networkTimeoutSeconds: 10,
            cacheableResponse: { statuses: [0, 200] },
          },
        },
        {
          urlPattern: /^\/api\/notes/,
          handler: 'NetworkFirst',
          options: {
            cacheName: 'api-notes',
            networkTimeoutSeconds: 10,
            cacheableResponse: { statuses: [0, 200] },
          },
        },
        {
          urlPattern: /^\/api\/labels/,
          handler: 'NetworkFirst',
          options: {
            cacheName: 'api-labels',
            networkTimeoutSeconds: 10,
            cacheableResponse: { statuses: [0, 200] },
          },
        },
        {
          urlPattern: /^\/api\/files\//,
          handler: 'NetworkOnly',
        },
        {
          urlPattern: /^\/api\/events(?:\?|$)/,
          handler: 'NetworkOnly',
        },
      ],
      cleanupOutdatedCaches: true,
    },
    client: {
      installPrompt: true,
    },
    devOptions: {
      enabled: process.env.NODE_ENV !== 'production',
    },
  },
})
