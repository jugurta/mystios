<script setup lang="ts">
import CompanyHeroSection from '~/components/company/CompanyHeroSection.vue'

const { t } = useI18n()
const { setMode } = useSiteMode()

setMode('company')

useSeoMeta({
  title: () => t('company.hero.eyebrow'),
  description: () => t('company.hero.subtitle'),
  ogTitle: () => `MYSTIOS · ${t('company.hero.title')}`,
  ogDescription: () => t('company.hero.subtitle'),
  ogImage: 'https://mystios.vercel.app/images/avatar.png',
  twitterCard: 'summary_large_image',
  twitterTitle: () => `MYSTIOS · ${t('company.hero.title')}`,
  twitterDescription: () => t('company.hero.subtitle'),
  twitterImage: 'https://mystios.vercel.app/images/avatar.png'
})
</script>

<template>
  <div class="relative">
    <CompanyHeroSection />
    <LazyCompanyTrustedBySection hydrate-on-visible />
    <LazyHomeServicesSection hydrate-on-visible />
    <LazyCompanyProcessSection hydrate-on-visible />
    <LazyHomeProjectsSection hydrate-on-visible />
    <LazyCompanyFounderBridgeSection hydrate-on-visible />
    <LazyHomeSkillsSection hydrate-on-visible />
    <LazyHomeCertificationsSection hydrate-on-visible />
    <LazyCompanyContactSection hydrate-on-visible />
  </div>
</template>
