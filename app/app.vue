<script setup lang="ts">
import { Analytics } from '@vercel/analytics/vue'

// Root application wrapper with Nuxt UI UApp
const { t } = useI18n()
const config = useRuntimeConfig()
const head = useLocaleHead({
  lang: true,
  dir: true,
  seo: true
})

const jsonLd = computed(() => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Jugurtha AIT OUFELLA',
  url: 'https://mystios.vercel.app',
  image: 'https://mystios.vercel.app/images/avatar.png',
  jobTitle: t('hero.title'),
  worksFor: {
    '@type': 'Organization',
    name: 'MYSTIOS'
  },
  sameAs: [
    'https://github.com/jugurta',
    'https://www.linkedin.com/in/jugurtha-aitoufella/',
    'https://medium.com/@jugurtha.aitoufella'
  ]
}))

const analyticsScripts = computed(() => {
  const scripts: Array<Record<string, string | boolean>> = []
  if (config.public.plausibleDomain) {
    scripts.push({
      src: 'https://plausible.io/js/script.js',
      defer: true,
      'data-domain': String(config.public.plausibleDomain)
    })
  }
  if (config.public.umamiWebsiteId) {
    scripts.push({
      src: String(config.public.umamiSrc || 'https://cloud.umami.is/script.js'),
      defer: true,
      'data-website-id': String(config.public.umamiWebsiteId)
    })
  }
  return scripts
})

const showVercelAnalytics = ref(false)

onMounted(() => {
  const host = window.location.hostname
  showVercelAnalytics.value = host !== 'localhost' && host !== '127.0.0.1'
})

useHead(() => ({
  htmlAttrs: {
    lang: head.value.htmlAttrs?.lang,
    dir: head.value.htmlAttrs?.dir
  },
  link: [...(head.value.link || [])],
  meta: [...(head.value.meta || [])],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: jsonLd.value
    },
    ...analyticsScripts.value
  ]
}))
</script>

<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <ClientOnly>
      <Analytics v-if="showVercelAnalytics" />
    </ClientOnly>
  </UApp>
</template>
