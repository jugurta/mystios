<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import BlueprintExplorer from '~/components/architecture/BlueprintExplorer.vue'

const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('arch.title'),
  description: () => t('arch.subtitle'),
  ogTitle: () => `Jugurtha AIT OUFELLA · ${t('arch.title')}`,
  ogDescription: () => t('arch.subtitle'),
  ogImage: 'https://mystios.vercel.app/images/avatar.png',
  twitterCard: 'summary_large_image',
  twitterTitle: () => `Jugurtha AIT OUFELLA · ${t('arch.title')}`,
  twitterDescription: () => t('arch.subtitle'),
  twitterImage: 'https://mystios.vercel.app/images/avatar.png'
})
</script>

<template>
  <section class="py-12 sm:py-20 bg-default min-h-[80vh]">
    <UContainer>
      <div class="mb-8">
        <UButton
          color="neutral"
          variant="ghost"
          size="sm"
          icon="i-lucide-arrow-left"
          :to="localePath('/')"
          class="cursor-pointer"
        >
          {{ t('arch.back_home') }}
        </UButton>
      </div>

      <SectionHeading
        :badge="t('arch.badge')"
        :title="t('arch.title')"
        :subtitle="t('arch.subtitle')"
      />

      <BlueprintExplorer />
    </UContainer>
  </section>
</template>
