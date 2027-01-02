// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  future: {
    compatibilityVersion: 4
  },
  devtools: { enabled: false },
  modules: [
    '@nuxt/ui',
    '@nuxtjs/i18n',
    '@nuxtjs/supabase',
    ...(process.env.VITEST ? ['@nuxt/test-utils/module'] : [])
  ],
  supabase: {
    url: process.env.SUPABASE_URL || 'https://placeholder.supabase.co',
    key: process.env.SUPABASE_KEY || 'placeholder-anon-key',
    redirect: false
  },
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      plausibleDomain: '',
      umamiWebsiteId: '',
      umamiSrc: 'https://cloud.umami.is/script.js',
      supabaseConfigured: Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_KEY)
    }
  },
  icon: {
    clientBundle: {
      scan: true,
      sizeLimitKb: 512,
      icons: [
        'lucide:sun',
        'lucide:moon',
        'lucide:monitor',
        'lucide:check',
        'lucide:palette',
        'lucide:rotate-ccw',
        'lucide:languages',
        'lucide:menu',
        'lucide:mail',
        'lucide:arrow-right',
        'lucide:arrow-left',
        'lucide:arrow-up',
        'lucide:external-link',
        'lucide:check-circle-2',
        'lucide:map-pin',
        'lucide:calendar',
        'lucide:quote',
        'lucide:graduation-cap',
        'lucide:shield-check',
        'lucide:layers',
        'lucide:server',
        'lucide:cloud',
        'lucide:database',
        'lucide:cpu',
        'lucide:code-2',
        'lucide:binary',
        'lucide:copy',
        'lucide:send',
        'lucide:info',
        'lucide:gamepad-2',
        'lucide:sparkles',
        'lucide:bot',
        'lucide:trash-2',
        'lucide:layout-list',
        'lucide:search',
        'lucide:printer',
        'lucide:file-text',
        'lucide:mic',
        'lucide:mic-off',
        'lucide:volume-2',
        'lucide:volume-x',
        'lucide:timer',
        'lucide:trophy',
        'lucide:x',
        'lucide:pen-line',
        'lucide:plus',
        'lucide:pencil',
        'lucide:eye',
        'lucide:log-out',
        'lucide:lock',
        'lucide:book-open',
        'lucide:globe',
        'lucide:smartphone',
        'lucide:rocket',
        'lucide:git-branch',
        'lucide:workflow',
        'lucide:zap',
        'lucide:hexagon',
        'lucide:building-2',
        'lucide:activity',
        'lucide:briefcase',
        'lucide:award',
        'lucide:arrow-up-right',
        'lucide:sliders-horizontal',
        'lucide:chevron-down',
        'lucide:chevron-left',
        'lucide:chevron-right',
        'lucide:user',
        'lucide:home',
        'lucide:compass',
        'lucide:folder-kanban',
        'simple-icons:github',
        'simple-icons:linkedin',
        'simple-icons:medium'
      ]
    }
  },
  app: {
    head: {
      titleTemplate: '%s · MYSTIOS · Jugurtha AIT OUFELLA',
      title: 'MYSTIOS · Software Engineering Studio & Jugurtha AIT OUFELLA',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'MYSTIOS Software Engineering Studio & Developer Portfolio of Jugurtha AIT OUFELLA — Custom Websites, Mobile Apps, AI-Integrated Development, Deployment, Cloud & Software Architecture.' },
        { property: 'og:site_name', content: 'MYSTIOS' },
        { property: 'og:type', content: 'website' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/images/mystios-logo-black.svg' },
        { rel: 'apple-touch-icon', href: '/images/mystios-icon-black.png' },
        { rel: 'alternate', type: 'text/markdown', href: '/llms.txt', title: 'LLMs.txt' }
      ]
    }
  },
  i18n: {
    baseUrl: 'https://mystios.vercel.app',
    strategy: 'prefix',
    defaultLocale: 'en',
    lazy: true,
    langDir: 'locales',
    locales: [
      {
        code: 'en',
        name: 'English',
        language: 'en-US',
        file: 'en.json'
      },
      {
        code: 'fr',
        name: 'Français',
        language: 'fr-FR',
        file: 'fr.json'
      }
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root'
    }
  },
  routeRules: {
    '/**': {
      headers: {
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'camera=(), microphone=(self), geolocation=()',
        'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'
      }
    },
    '/images/**': {
      headers: {
        'Cache-Control': 'public, max-age=31536000, immutable'
      }
    },
    '/favicon.png': {
      headers: {
        'Cache-Control': 'public, max-age=86400'
      }
    }
  },
  nitro: {
    compressPublicAssets: true,
    prerender: {
      routes: [
        '/',
        '/en',
        '/fr',
        '/en/company',
        '/fr/company',
        '/en/developer',
        '/fr/developer',
        '/en/services',
        '/fr/services',
        '/en/projects',
        '/fr/projects',
        '/en/experience',
        '/fr/experience',
        '/en/skills',
        '/fr/skills',
        '/en/contact',
        '/fr/contact',
        '/en/blog',
        '/fr/blog',
        '/en/game',
        '/fr/game',
        '/en/ai',
        '/fr/ai',
        '/en/cv',
        '/fr/cv',
        '/en/architecture',
        '/fr/architecture',
        '/en/agent',
        '/fr/agent',
        '/en/mentions-legales',
        '/fr/mentions-legales',
        '/llms.txt',
        '/llms-full.txt'
      ]
    }
  }
})
