<script setup lang="ts">
// Root application wrapper with Nuxt UI UApp
const { t } = useI18n()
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
    }
  ]
}))
</script>

<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
