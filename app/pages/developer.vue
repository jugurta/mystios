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
    <LazyHomeAboutSection hydrate-on-visible />
    <LazyHomeServicesSection hydrate-on-visible />
    <LazyHomeExperienceSection hydrate-on-visible />
    <LazyHomeProjectsSection hydrate-on-visible />
    <LazyHomeSkillsSection hydrate-on-visible />
    <LazyHomeCertificationsSection hydrate-on-visible />
    <LazyHomeArticlesSection hydrate-on-visible />
    <LazyHomeContactSection hydrate-on-visible />
  </div>
</template>
