<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import ExperienceSection from '~/components/home/ExperienceSection.vue'
import AboutSection from '~/components/home/AboutSection.vue'

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { setMode } = useSiteMode()

setMode('developer')

const activeTab = ref<'career' | 'about'>(route.hash === '#about' ? 'about' : 'career')

watch(() => route.hash, (hash) => {
  if (hash === '#about') activeTab.value = 'about'
  else if (hash === '#experience') activeTab.value = 'career'
})

useSeoMeta({
  title: () => t('pages.experience.title'),
  description: () => t('pages.experience.subtitle'),
  ogTitle: () => `Jugurtha AIT OUFELLA · ${t('pages.experience.title')}`,
  ogDescription: () => t('pages.experience.subtitle'),
  ogImage: 'https://mystios.vercel.app/images/avatar.png',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <div class="py-10 sm:py-16">
    <UContainer class="space-y-8">
      <!-- Top Breadcrumb & Quick Actions -->
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <UButton
            color="neutral"
            variant="ghost"
            size="sm"
            icon="i-lucide-arrow-left"
            :to="localePath('/developer')"
            class="rounded-full"
          >
            {{ t('mode.developer') }}
          </UButton>
          <span class="text-muted text-xs" aria-hidden="true">·</span>
          <UButton
            color="neutral"
            variant="ghost"
            size="sm"
            icon="i-lucide-building-2"
            :to="localePath('/')"
            class="rounded-full"
            @click="setMode('company')"
          >
            {{ t('mode.company') }}
          </UButton>
        </div>

        <UButton
          color="neutral"
          variant="outline"
          size="xs"
          icon="i-lucide-file-text"
          :to="localePath('/cv')"
          class="rounded-full font-mono"
        >
          {{ t('nav.cv') }}
        </UButton>
      </div>

      <SectionHeading
        as="h1"
        :badge="t('pages.experience.badge')"
        :title="t('pages.experience.title')"
        :subtitle="t('pages.experience.subtitle')"
        class="mb-0!"
      />

      <!-- Section Tabs -->
      <div
        role="tablist"
        :aria-label="t('pages.experience.title')"
        class="inline-flex w-full sm:w-auto rounded-2xl border border-default bg-muted/40 p-1 gap-1"
      >
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'career'"
          class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
          :class="activeTab === 'career'
            ? 'bg-primary text-inverted shadow-xs'
            : 'text-muted hover:text-highlighted'"
          @click="activeTab = 'career'"
        >
          <UIcon name="i-lucide-briefcase" class="w-4 h-4" />
          <span>{{ t('pages.experience.tab_career') }}</span>
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'about'"
          class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
          :class="activeTab === 'about'
            ? 'bg-primary text-inverted shadow-xs'
            : 'text-muted hover:text-highlighted'"
          @click="activeTab = 'about'"
        >
          <UIcon name="i-lucide-user" class="w-4 h-4" />
          <span>{{ t('pages.experience.tab_about') }}</span>
        </button>
      </div>

      <!-- Active Tab Content -->
      <div>
        <ExperienceSection v-if="activeTab === 'career'" embedded />
        <AboutSection v-else embedded />
      </div>

      <!-- Next Pages Navigation -->
      <div class="pt-6 border-t border-default flex flex-wrap items-center justify-between gap-3">
        <UButton
          color="neutral"
          variant="outline"
          size="sm"
          icon="i-lucide-code-2"
          trailing-icon="i-lucide-arrow-right"
          :to="localePath('/skills')"
          class="rounded-full"
        >
          {{ t('pages.skills.title') }}
        </UButton>
        <UButton
          color="primary"
          variant="soft"
          size="sm"
          icon="i-lucide-layers"
          trailing-icon="i-lucide-arrow-right"
          :to="localePath('/projects')"
          class="rounded-full"
        >
          {{ t('nav.projects') }}
        </UButton>
      </div>
    </UContainer>
  </div>
</template>
