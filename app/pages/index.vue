<script setup lang="ts">
import CompanyHeroSection from '~/components/company/CompanyHeroSection.vue'
import HeroSection from '~/components/home/HeroSection.vue'

const { t } = useI18n()
const route = useRoute()
const { isCompany, setMode } = useSiteMode()

if (route.query.mode === 'developer') {
  setMode('developer')
} else {
  setMode('company')
}

watch(() => route.query.mode, (val) => {
  if (val === 'developer') setMode('developer')
  else setMode('company')
})

useHead({
  link: [
    {
      rel: 'preload',
      as: 'image',
      href: '/images/avatar.webp',
      fetchpriority: 'high'
    }
  ]
})

useSeoMeta({
  title: () => isCompany.value ? t('company.hero.eyebrow') : t('hero.title'),
  description: () => isCompany.value ? t('company.hero.subtitle') : t('hero.subtitle'),
  ogTitle: () => isCompany.value
    ? `MYSTIOS · ${t('company.hero.title')}`
    : `Jugurtha AIT OUFELLA · ${t('hero.title')}`,
  ogDescription: () => isCompany.value ? t('company.hero.subtitle') : t('hero.subtitle'),
  ogImage: 'https://mystios.vercel.app/images/avatar.png',
  twitterCard: 'summary_large_image',
  twitterTitle: () => isCompany.value
    ? `MYSTIOS · ${t('company.hero.title')}`
    : `Jugurtha AIT OUFELLA · ${t('hero.title')}`,
  twitterDescription: () => isCompany.value ? t('company.hero.subtitle') : t('hero.subtitle'),
  twitterImage: 'https://mystios.vercel.app/images/avatar.png'
})
</script>

<template>
  <div class="relative">
    <!-- MYSTIOS Company Side (Default) -->
    <template v-if="isCompany">
      <CompanyHeroSection />
      <LazyCompanyTrustedBySection hydrate-on-visible />
      <LazyHomeServicesSection hydrate-on-visible />
      <LazyCompanyProcessSection hydrate-on-visible />
      <LazyHomeProjectsSection hydrate-on-visible />
      <LazyCompanyFounderBridgeSection hydrate-on-visible />
      <LazyHomeSkillsSection hydrate-on-visible />
      <LazyHomeCertificationsSection hydrate-on-visible />
      <LazyCompanyContactSection hydrate-on-visible />
    </template>

    <!-- Developer Portfolio Side -->
    <template v-else>
      <HeroSection />
      <LazyHomeAboutSection hydrate-on-visible />
      <LazyHomeServicesSection hydrate-on-visible />
      <LazyHomeExperienceSection hydrate-on-visible />
      <LazyHomeProjectsSection hydrate-on-visible />
      <LazyHomeSkillsSection hydrate-on-visible />
      <LazyHomeCertificationsSection hydrate-on-visible />
      <LazyHomeArticlesSection hydrate-on-visible />
      <LazyHomeContactSection hydrate-on-visible />
    </template>
  </div>
</template>
