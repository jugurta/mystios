<script setup lang="ts">
import HeroSection from '~/components/home/HeroSection.vue'

const { t } = useI18n()
const { setMode } = useSiteMode()

setMode('developer')

useSeoMeta({
  title: () => t('hero.title'),
  description: () => t('hero.subtitle'),
  ogTitle: () => `Jugurtha AIT OUFELLA · ${t('hero.title')}`,
  ogDescription: () => t('hero.subtitle'),
  ogImage: 'https://mystios.vercel.app/images/avatar.png',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <div class="relative">
    <HeroSection />
    <LazyHomeProjectsSection hydrate-on-visible />
    <LazyHomeExploreHubSection mode="developer" hydrate-on-visible />
  </div>
</template>
