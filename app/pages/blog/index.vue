<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import type { BlogArticle } from '~/composables/useBlogArticles'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const { isConfigured, fetchPublishedArticles } = useBlogArticles()

useSeoMeta({
  title: () => t('blog.title'),
  description: () => t('blog.subtitle')
})

const articles = ref<BlogArticle[]>([])
const showAllLocales = ref(false)
const isLoading = ref(true)

async function loadArticles() {
  if (!isConfigured.value) {
    articles.value = []
    isLoading.value = false
    return
  }
  isLoading.value = true
  try {
    articles.value = await fetchPublishedArticles(showAllLocales.value ? undefined : locale.value)
  } catch {
    articles.value = []
  } finally {
    isLoading.value = false
  }
}

watch([locale, showAllLocales], () => {
  loadArticles()
})

onMounted(() => {
  loadArticles()
})

function formatDate(iso: string | null) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString(locale.value === 'fr' ? 'fr-FR' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
</script>

<template>
  <section class="py-16 min-h-[75vh]">
    <UContainer class="space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <SectionHeading
          :badge="t('blog.title')"
          :title="t('blog.title')"
          :subtitle="t('blog.subtitle')"
          class="mb-0"
        />

        <label class="inline-flex items-center gap-2 text-xs font-mono text-muted cursor-pointer shrink-0 pb-1">
          <input
            v-model="showAllLocales"
            type="checkbox"
            class="h-4 w-4 rounded border-default accent-primary"
          >
          <span>{{ t('blog.all_locales') }}</span>
        </label>
      </div>

      <div v-if="isLoading" class="py-12 text-center text-sm font-mono text-muted">
        Loading...
      </div>

      <div
        v-else-if="articles.length === 0"
        class="rounded-2xl border border-dashed border-default bg-muted/20 p-12 text-center text-sm text-muted"
      >
        {{ t('blog.empty') }}
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <NuxtLink
          v-for="article in articles"
          :key="article.id"
          :to="localePath(`/blog/${article.slug}`)"
          class="group flex flex-col justify-between rounded-2xl border border-default bg-default p-6 sm:p-8 shadow-xs hover:border-primary/60 hover:shadow-md transition-all duration-200"
        >
          <div class="space-y-3">
            <img
              v-if="article.cover_image"
              :src="article.cover_image"
              :alt="article.title"
              width="640"
              height="360"
              loading="lazy"
              decoding="async"
              class="w-full aspect-video object-cover rounded-xl border border-default"
            >

            <div class="flex items-center justify-between text-xs font-mono text-muted">
              <UBadge color="primary" variant="subtle" size="xs" class="uppercase">
                {{ article.locale }}
              </UBadge>
              <span>{{ formatDate(article.published_at || article.created_at) }}</span>
            </div>

            <h2 class="text-lg font-bold text-highlighted group-hover:text-primary transition-colors leading-snug">
              {{ article.title }}
            </h2>

            <p v-if="article.excerpt" class="text-sm text-muted leading-relaxed line-clamp-3">
              {{ article.excerpt }}
            </p>
          </div>

          <div class="pt-6 mt-6 border-t border-default flex items-center justify-between gap-4">
            <div class="flex flex-wrap gap-1.5">
              <UBadge
                v-for="tag in article.tags"
                :key="tag"
                color="neutral"
                variant="subtle"
                size="xs"
                class="font-mono text-[10px]"
              >
                {{ tag }}
              </UBadge>
            </div>

            <span class="inline-flex items-center gap-1 text-xs font-mono font-medium text-primary shrink-0 group-hover:translate-x-1 transition-transform">
              {{ t('blog.read_more') }}
              <UIcon name="i-lucide-arrow-right" class="w-3.5 h-3.5" />
            </span>
          </div>
        </NuxtLink>
      </div>
    </UContainer>
  </section>
</template>
