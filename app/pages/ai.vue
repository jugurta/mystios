<script setup lang="ts">
import PortfolioAssistant from '~/components/ai/PortfolioAssistant.vue'

const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('nav.ai_mode'),
  description: () => t('ai.subtitle'),
  ogTitle: () => `Jugurtha AIT OUFELLA · ${t('nav.ai_mode')}`,
  ogDescription: () => t('ai.subtitle'),
  ogImage: 'https://mystios.vercel.app/images/avatar.png',
  twitterCard: 'summary_large_image',
  twitterTitle: () => `Jugurtha AIT OUFELLA · ${t('nav.ai_mode')}`,
  twitterDescription: () => t('ai.subtitle'),
  twitterImage: 'https://mystios.vercel.app/images/avatar.png'
})
</script>

<template>
  <PortfolioAssistant @switch-to-classic="navigateTo(localePath('/'))" />
</template>
