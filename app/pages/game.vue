<script setup lang="ts">
import PortfolioPlatformer from '~/components/game/PortfolioPlatformer.vue'

const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('nav.game_experience'),
  description: () => t('hero.subtitle'),
  ogTitle: () => `Jugurtha AIT OUFELLA · ${t('nav.game_experience')}`,
  ogDescription: () => t('hero.subtitle'),
  ogImage: 'https://mystios.vercel.app/images/avatar.png',
  twitterCard: 'summary_large_image',
  twitterTitle: () => `Jugurtha AIT OUFELLA · ${t('nav.game_experience')}`,
  twitterDescription: () => t('hero.subtitle'),
  twitterImage: 'https://mystios.vercel.app/images/avatar.png'
})
</script>

<template>
  <PortfolioPlatformer @switch-to-classic="navigateTo(localePath('/'))" />
</template>
