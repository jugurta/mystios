<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import type { BlogArticle } from '~/types/blog'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const { articles: mediumArticles } = usePortfolio()
const { isConfigured, fetchPublishedArticles } = useBlogArticles()

useSeoMeta({
  title: () => t('nav.blog'),
  description: () => t('articles.subtitle'),
  ogTitle: () => `Jugurtha AIT OUFELLA · ${t('nav.blog')}`,
  ogDescription: () => t('articles.subtitle'),
  ogImage: 'https://mystios.vercel.app/images/avatar.png',
  twitterCard: 'summary_large_image'
})

const blogPosts = ref<BlogArticle[]>([])
const showAllLocales = ref(false)
const isLoading = ref(false)
const sourceFilter = ref<'all' | 'blog' | 'medium'>('all')

async function loadArticles() {
  if (!isConfigured.value) {
    blogPosts.value = []
    isLoading.value = false
    return
  }
  isLoading.value = true
  try {
    blogPosts.value = await fetchPublishedArticles(showAllLocales.value ? undefined : locale.value)
  } catch {
    blogPosts.value = []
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

const showBlogPosts = computed(() => sourceFilter.value === 'all' || sourceFilter.value === 'blog')
const showMediumArticles = computed(() => sourceFilter.value === 'all' || sourceFilter.value === 'medium')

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
  <section class="py-10 sm:py-16 min-h-[75vh]">
    <UContainer class="space-y-8">
      <!-- Top Breadcrumb -->
      <div>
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
      </div>

      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <SectionHeading
          as="h1"
          :badge="t('articles.badge')"
          :title="t('nav.blog')"
          :subtitle="t('articles.subtitle')"
          class="mb-0!"
        />

        <label
          v-if="isConfigured"
          class="inline-flex items-center gap-2 text-xs font-mono text-muted cursor-pointer shrink-0 pb-1"
        >
          <input
            v-model="showAllLocales"
            type="checkbox"
            class="h-4 w-4 rounded border-default accent-primary"
          >
          <span>{{ t('blog.all_locales') }}</span>
        </label>
      </div>

      <!-- Source Filter Pills -->
      <div class="flex flex-wrap items-center gap-2 pb-4 border-b border-default">
        <UButton
          :color="sourceFilter === 'all' ? 'primary' : 'neutral'"
          :variant="sourceFilter === 'all' ? 'solid' : 'ghost'"
          size="sm"
          class="rounded-full cursor-pointer text-xs font-mono"
          @click="sourceFilter = 'all'"
        >
          {{ t('pages.blog.filter_all') }} ({{ blogPosts.length + mediumArticles.length }})
        </UButton>
        <UButton
          v-if="blogPosts.length > 0"
          :color="sourceFilter === 'blog' ? 'primary' : 'neutral'"
          :variant="sourceFilter === 'blog' ? 'solid' : 'ghost'"
          size="sm"
          icon="i-lucide-book-open"
          class="rounded-full cursor-pointer text-xs font-mono"
          @click="sourceFilter = 'blog'"
        >
          {{ t('pages.blog.filter_blog') }} ({{ blogPosts.length }})
        </UButton>
        <UButton
          :color="sourceFilter === 'medium' ? 'primary' : 'neutral'"
          :variant="sourceFilter === 'medium' ? 'solid' : 'ghost'"
          size="sm"
          icon="i-simple-icons-medium"
          class="rounded-full cursor-pointer text-xs font-mono"
          @click="sourceFilter = 'medium'"
        >
          {{ t('pages.blog.filter_medium') }} ({{ mediumArticles.length }})
        </UButton>
      </div>

      <div v-if="isLoading" class="py-8 text-center text-sm font-mono text-muted">
        Loading...
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <!-- Supabase Blog Posts -->
        <template v-if="showBlogPosts">
          <NuxtLink
            v-for="article in blogPosts"
            :key="`blog-${article.id}`"
            :to="localePath(`/blog/${article.slug}`)"
            class="group flex flex-col justify-between rounded-2xl border border-default bg-default p-5 sm:p-7 shadow-xs hover:border-primary/60 hover:shadow-md transition-all duration-200"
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
                <span class="inline-flex items-center gap-1.5 font-semibold text-highlighted">
                  <UIcon name="i-lucide-book-open" class="w-3.5 h-3.5 text-primary" />
                  {{ t('blog.title') }}
                  <UBadge color="primary" variant="subtle" size="xs" class="uppercase">
                    {{ article.locale }}
                  </UBadge>
                </span>
                <span>{{ formatDate(article.published_at || article.created_at) }}</span>
              </div>

              <h2 class="text-base sm:text-lg font-bold text-highlighted group-hover:text-primary transition-colors leading-snug">
                {{ article.title }}
              </h2>

              <p v-if="article.excerpt" class="text-xs sm:text-sm text-muted leading-relaxed line-clamp-3">
                {{ article.excerpt }}
              </p>
            </div>

            <div class="pt-4 mt-4 border-t border-default flex items-center justify-between gap-4">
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
        </template>

        <!-- Medium Technical Articles -->
        <template v-if="showMediumArticles">
          <a
            v-for="article in mediumArticles"
            :key="article.id"
            :href="article.url"
            target="_blank"
            rel="noopener noreferrer"
            class="group flex flex-col justify-between rounded-2xl border border-default bg-default p-5 sm:p-7 shadow-xs hover:border-primary/60 hover:shadow-md transition-all duration-200"
          >
            <div class="space-y-3">
              <div class="flex items-center justify-between text-xs font-mono text-muted">
                <span class="flex items-center gap-1.5 font-semibold text-highlighted">
                  <UIcon name="i-simple-icons-medium" class="w-3.5 h-3.5 text-primary" />
                  {{ article.platform }}
                </span>
                <span>{{ article.date }}</span>
              </div>

              <h2 class="text-base sm:text-lg font-bold text-highlighted group-hover:text-primary transition-colors leading-snug">
                {{ article.title }}
              </h2>

              <p class="text-xs sm:text-sm text-muted leading-relaxed">
                {{ t(article.descriptionKey) }}
              </p>
            </div>

            <div class="pt-4 mt-4 border-t border-default flex items-center justify-between gap-4">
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
                {{ t('articles.read_article') }}
                <UIcon name="i-lucide-arrow-right" class="w-3.5 h-3.5" />
              </span>
            </div>
          </a>
        </template>
      </div>
    </UContainer>
  </section>
</template>
