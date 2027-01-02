<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import CompanyContactSection from '~/components/company/CompanyContactSection.vue'
import ContactSection from '~/components/home/ContactSection.vue'

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { mode, setMode } = useSiteMode()

const activeTab = ref<'company' | 'developer'>(
  route.query.mode === 'developer'
    ? 'developer'
    : route.query.mode === 'company'
      ? 'company'
      : mode.value
)

watch(() => route.query.mode, (val) => {
  if (val === 'developer') {
    activeTab.value = 'developer'
    setMode('developer')
  } else if (val === 'company') {
    activeTab.value = 'company'
    setMode('company')
  }
})

function selectTab(next: 'company' | 'developer') {
  activeTab.value = next
  setMode(next)
}

useSeoMeta({
  title: () => t('pages.contact.title'),
  description: () => t('pages.contact.subtitle'),
  ogTitle: () => `MYSTIOS · ${t('pages.contact.title')}`,
  ogDescription: () => t('pages.contact.subtitle'),
  ogImage: 'https://mystios.vercel.app/images/avatar.png',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <div id="contact" class="py-10 sm:py-16 scroll-mt-16">
    <UContainer class="space-y-8">
      <!-- Top Breadcrumb -->
      <div class="flex flex-wrap items-center gap-2">
        <UButton
          color="neutral"
          variant="ghost"
          size="sm"
          icon="i-lucide-arrow-left"
          :to="localePath(activeTab === 'company' ? '/' : '/developer')"
          class="rounded-full"
        >
          {{ activeTab === 'company' ? t('nav.company') : t('mode.developer') }}
        </UButton>
      </div>

      <SectionHeading
        as="h1"
        :badge="t('pages.contact.badge')"
        :title="t('pages.contact.title')"
        :subtitle="t('pages.contact.subtitle')"
        class="mb-0!"
      />

      <!-- Inquiry Type Tabs -->
      <div
        role="tablist"
        :aria-label="t('pages.contact.title')"
        class="inline-flex w-full sm:w-auto rounded-2xl border border-default bg-muted/40 p-1 gap-1"
      >
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'company'"
          class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
          :class="activeTab === 'company'
            ? 'bg-primary text-inverted shadow-xs'
            : 'text-muted hover:text-highlighted'"
          @click="selectTab('company')"
        >
          <UIcon name="i-lucide-building-2" class="w-4 h-4" />
          <span>{{ t('pages.contact.tab_company') }}</span>
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'developer'"
          class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
          :class="activeTab === 'developer'
            ? 'bg-primary text-inverted shadow-xs'
            : 'text-muted hover:text-highlighted'"
          @click="selectTab('developer')"
        >
          <UIcon name="i-lucide-code-2" class="w-4 h-4" />
          <span>{{ t('pages.contact.tab_developer') }}</span>
        </button>
      </div>

      <div>
        <CompanyContactSection v-if="activeTab === 'company'" embedded />
        <ContactSection v-else embedded />
      </div>
    </UContainer>
  </div>
</template>
