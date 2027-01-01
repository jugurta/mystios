<script setup lang="ts">
import HeroSection from '~/components/home/HeroSection.vue'
import AboutSection from '~/components/home/AboutSection.vue'
import ExperienceSection from '~/components/home/ExperienceSection.vue'
import ProjectsSection from '~/components/home/ProjectsSection.vue'
import SkillsSection from '~/components/home/SkillsSection.vue'
import CertificationsSection from '~/components/home/CertificationsSection.vue'
import ArticlesSection from '~/components/home/ArticlesSection.vue'
import ContactSection from '~/components/home/ContactSection.vue'

const { t } = useI18n()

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
  title: () => t('hero.title'),
  description: () => t('hero.subtitle'),
  ogTitle: () => `Jugurtha AIT OUFELLA · ${t('hero.title')}`,
  ogDescription: () => t('hero.subtitle'),
  ogImage: 'https://mystios.vercel.app/images/avatar.png',
  twitterCard: 'summary_large_image',
  twitterTitle: () => `Jugurtha AIT OUFELLA · ${t('hero.title')}`,
  twitterDescription: () => t('hero.subtitle'),
  twitterImage: 'https://mystios.vercel.app/images/avatar.png'
})
</script>

<template>
  <div class="relative">
    <HeroSection />
    <AboutSection />
    <ExperienceSection />
    <ProjectsSection />
    <SkillsSection />
    <CertificationsSection />
    <ArticlesSection />
    <ContactSection />
  </div>
</template>
