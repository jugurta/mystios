<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import SkillsSection from '~/components/home/SkillsSection.vue'
import CertificationsSection from '~/components/home/CertificationsSection.vue'

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { certifications } = usePortfolio()
const { isCompany } = useSiteMode()

const activeTab = ref<'skills' | 'certifications'>(
  route.hash === '#certifications' ? 'certifications' : 'skills'
)

watch(() => route.hash, (hash) => {
  if (hash === '#certifications') activeTab.value = 'certifications'
  else if (hash === '#skills') activeTab.value = 'skills'
})

useSeoMeta({
  title: () => t('pages.skills.title'),
  description: () => t('pages.skills.subtitle'),
  ogTitle: () => `MYSTIOS · ${t('pages.skills.title')}`,
  ogDescription: () => t('pages.skills.subtitle'),
  ogImage: 'https://mystios.vercel.app/images/avatar.png',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <div class="py-10 sm:py-16">
    <UContainer class="space-y-8">
      <!-- Top Breadcrumb -->
      <div class="flex flex-wrap items-center justify-between gap-3">
        <UButton
          color="neutral"
          variant="ghost"
          size="sm"
          icon="i-lucide-arrow-left"
          :to="localePath(isCompany ? '/' : '/developer')"
          class="rounded-full"
        >
          {{ isCompany ? t('nav.company') : t('mode.developer') }}
        </UButton>

        <UButton
          color="neutral"
          variant="outline"
          size="xs"
          icon="i-lucide-layers"
          :to="localePath('/architecture')"
          class="rounded-full font-mono"
        >
          {{ t('nav.architecture') }}
        </UButton>
      </div>

      <SectionHeading
        as="h1"
        :badge="t('pages.skills.badge')"
        :title="t('pages.skills.title')"
        :subtitle="t('pages.skills.subtitle')"
        class="mb-0!"
      />

      <!-- Section Tabs -->
      <div
        role="tablist"
        :aria-label="t('pages.skills.title')"
        class="inline-flex w-full sm:w-auto rounded-2xl border border-default bg-muted/40 p-1 gap-1"
      >
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'skills'"
          class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
          :class="activeTab === 'skills'
            ? 'bg-primary text-inverted shadow-xs'
            : 'text-muted hover:text-highlighted'"
          @click="activeTab = 'skills'"
        >
          <UIcon name="i-lucide-code-2" class="w-4 h-4" />
          <span>{{ t('pages.skills.tab_skills') }}</span>
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'certifications'"
          class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
          :class="activeTab === 'certifications'
            ? 'bg-primary text-inverted shadow-xs'
            : 'text-muted hover:text-highlighted'"
          @click="activeTab = 'certifications'"
        >
          <UIcon name="i-lucide-award" class="w-4 h-4" />
          <span>{{ t('pages.skills.tab_certifications') }}</span>
          <span
            class="rounded-full px-1.5 py-0.5 text-[10px] font-mono"
            :class="activeTab === 'certifications' ? 'bg-inverted/15 text-inverted' : 'bg-muted text-muted'"
          >
            {{ certifications.length }}
          </span>
        </button>
      </div>

      <!-- Active Tab Content -->
      <div>
        <SkillsSection v-if="activeTab === 'skills'" embedded />
        <CertificationsSection v-else embedded />
      </div>

      <!-- Next Pages Navigation -->
      <div class="pt-6 border-t border-default flex flex-wrap items-center justify-between gap-3">
        <UButton
          color="neutral"
          variant="outline"
          size="sm"
          icon="i-lucide-briefcase"
          trailing-icon="i-lucide-arrow-right"
          :to="localePath('/experience')"
          class="rounded-full"
        >
          {{ t('pages.experience.title') }}
        </UButton>
        <UButton
          color="primary"
          variant="soft"
          size="sm"
          icon="i-lucide-mail"
          trailing-icon="i-lucide-arrow-right"
          :to="localePath('/contact')"
          class="rounded-full"
        >
          {{ t('nav.contact') }}
        </UButton>
      </div>
    </UContainer>
  </div>
</template>
