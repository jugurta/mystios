<script setup lang="ts">
import { marked } from 'marked'
import type { BlogArticle } from '~/composables/useBlogArticles'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { isConfigured, fetchArticleBySlug } = useBlogArticles()

const article = ref<BlogArticle | null>(null)
const isLoading = ref(true)

const renderedHtml = computed(() => {
  return marked.parse(article.value?.content || '') as string
})

useSeoMeta({
  title: () => article.value?.title || t('blog.title'),
  description: () => article.value?.excerpt || t('blog.subtitle')
})

onMounted(async () => {
  if (!isConfigured.value) {
    isLoading.value = false
    return
  }
  const slug = String(route.params.slug || '')
  try {
    article.value = await fetchArticleBySlug(slug)
  } catch {
    article.value = null
  } finally {
    isLoading.value = false
  }
})

function formatDate(iso: string | null) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString(locale.value === 'fr' ? 'fr-FR' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}
</script>

<template>
  <article class="py-16 min-h-[75vh]">
    <UContainer class="max-w-3xl space-y-8">
      <UButton
        color="neutral"
        variant="ghost"
        size="sm"
        icon="i-lucide-arrow-left"
        :to="localePath('/blog')"
      >
        {{ t('blog.back_to_blog') }}
      </UButton>

      <div v-if="isLoading" class="py-16 text-center text-sm font-mono text-muted">
        Loading...
      </div>

      <div
        v-else-if="!article"
        class="rounded-2xl border border-dashed border-default bg-muted/20 p-12 text-center text-sm text-muted"
      >
        {{ t('blog.not_found') }}
      </div>

      <template v-else>
        <header class="space-y-4 pb-8 border-b border-default">
          <div class="flex flex-wrap items-center gap-2 text-xs font-mono text-muted">
            <UBadge color="primary" variant="subtle" size="xs" class="uppercase">
              {{ article.locale }}
            </UBadge>
            <span>
              {{ t('blog.published_on') }} {{ formatDate(article.published_at || article.created_at) }}
            </span>
          </div>

          <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-highlighted leading-tight">
            {{ article.title }}
          </h1>

          <p v-if="article.excerpt" class="text-base text-muted leading-relaxed">
            {{ article.excerpt }}
          </p>

          <div v-if="article.tags.length > 0" class="flex flex-wrap gap-1.5 pt-1">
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

          <img
            v-if="article.cover_image"
            :src="article.cover_image"
            :alt="article.title"
            width="960"
            height="540"
            class="w-full aspect-video object-cover rounded-2xl border border-default mt-4"
          >
        </header>

        <div class="blog-prose space-y-4 text-default leading-relaxed">
          <!-- eslint-disable-next-line vue/no-v-html -->
          <div v-html="renderedHtml" />
        </div>
      </template>
    </UContainer>
  </article>
</template>

<style scoped>
.blog-prose :deep(h1),
.blog-prose :deep(h2),
.blog-prose :deep(h3) {
  color: var(--ui-text-highlighted);
  font-weight: 700;
  margin-top: 1.75rem;
  margin-bottom: 0.75rem;
  line-height: 1.3;
}

.blog-prose :deep(h2) {
  font-size: 1.5rem;
}

.blog-prose :deep(h3) {
  font-size: 1.25rem;
}

.blog-prose :deep(p) {
  margin-bottom: 1rem;
}

.blog-prose :deep(ul),
.blog-prose :deep(ol) {
  padding-left: 1.5rem;
  margin-bottom: 1rem;
  list-style: revert;
}

.blog-prose :deep(code) {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.875em;
  background: color-mix(in srgb, var(--ui-bg-muted) 80%, transparent);
  padding: 0.15rem 0.35rem;
  border-radius: 0.25rem;
}

.blog-prose :deep(pre) {
  overflow-x: auto;
  padding: 1rem;
  border-radius: 0.75rem;
  border: 1px solid var(--ui-border);
  background: var(--ui-bg-muted);
  margin-bottom: 1.25rem;
}

.blog-prose :deep(pre code) {
  background: transparent;
  padding: 0;
}

.blog-prose :deep(a) {
  color: var(--ui-primary);
  text-decoration: underline;
}

.blog-prose :deep(blockquote) {
  border-left: 3px solid var(--ui-primary);
  padding-left: 1rem;
  color: var(--ui-text-muted);
  font-style: italic;
  margin-bottom: 1rem;
}
</style>
