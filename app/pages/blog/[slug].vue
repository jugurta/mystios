<script setup lang="ts">
import { renderMarkdown } from '~/utils/markdown'
import { estimateReadingTime } from '~/utils/readingTime'

interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  coverImage: string | null
  tags: string[]
  locale: string
  published: boolean
  publishedAt: string | null
  createdAt: string
  updatedAt: string
}

const route = useRoute()
const { t, locale } = useI18n()
const localePath = useLocalePath()

const slug = computed(() => String(route.params.slug || ''))
const { data: post, error } = await useFetch<BlogPost>(() => `/api/blogs/${slug.value}`)

const renderedContent = computed(() => renderMarkdown(post.value?.content || ''))

const readingTime = computed(() => estimateReadingTime(post.value?.content || ''))

function formatDate(dateStr: string | null) {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString(locale.value === 'fr' ? 'fr-FR' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

useSeoMeta({
  title: () => post.value?.title || t('blog.title'),
  description: () => post.value?.excerpt || t('blog.subtitle')
})
</script>

<template>
  <section class="py-12 sm:py-16 min-h-[75vh]">
    <UContainer class="max-w-3xl">
      <div class="mb-8">
        <UButton
          color="neutral"
          variant="ghost"
          size="sm"
          icon="i-lucide-arrow-left"
          :to="localePath('/blog')"
        >
          {{ t('blog.back_to_blog') }}
        </UButton>
      </div>

      <div v-if="error || !post" class="rounded-2xl border border-default bg-muted/10 p-10 text-center space-y-3">
        <UIcon name="i-lucide-file-text" class="w-10 h-10 text-muted mx-auto" />
        <h1 class="text-xl font-bold text-highlighted">
          {{ t('blog.not_found_title') }}
        </h1>
        <p class="text-sm text-muted">
          {{ t('blog.not_found_desc') }}
        </p>
      </div>

      <article v-else class="space-y-8">
        <header class="space-y-4">
          <div class="flex flex-wrap items-center gap-3 text-xs font-mono text-muted">
            <span class="inline-flex items-center gap-1.5">
              <UIcon name="i-lucide-calendar" class="w-3.5 h-3.5 text-primary" />
              {{ formatDate(post.publishedAt || post.createdAt) }}
            </span>
            <span>·</span>
            <span class="inline-flex items-center gap-1.5">
              <UIcon name="i-lucide-clock" class="w-3.5 h-3.5 text-primary" />
              {{ readingTime }} {{ t('blog.min_read') }}
            </span>
            <UBadge v-if="!post.published" color="warning" variant="subtle" size="xs">
              {{ t('admin.draft') }}
            </UBadge>
          </div>

          <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-highlighted leading-tight">
            {{ post.title }}
          </h1>

          <p v-if="post.excerpt" class="text-base sm:text-lg text-muted leading-relaxed">
            {{ post.excerpt }}
          </p>

          <div v-if="post.tags.length" class="flex flex-wrap gap-2 pt-1">
            <UBadge
              v-for="tag in post.tags"
              :key="tag"
              color="primary"
              variant="subtle"
              size="xs"
              class="font-mono"
            >
              {{ tag }}
            </UBadge>
          </div>
        </header>

        <div v-if="post.coverImage" class="overflow-hidden rounded-2xl border border-default bg-muted">
          <img
            :src="post.coverImage"
            :alt="post.title"
            class="w-full max-h-[420px] object-cover"
          />
        </div>

        <div
          class="blog-prose pt-4 border-t border-default"
          v-html="renderedContent"
        />
      </article>
    </UContainer>
  </section>
</template>

<style scoped>
.blog-prose :deep(h1),
.blog-prose :deep(h2),
.blog-prose :deep(h3),
.blog-prose :deep(h4) {
  color: var(--ui-text-highlighted);
  font-weight: 700;
  margin-top: 1.75em;
  margin-bottom: 0.6em;
  line-height: 1.3;
}
.blog-prose :deep(h1) { font-size: 1.875rem; }
.blog-prose :deep(h2) { font-size: 1.5rem; }
.blog-prose :deep(h3) { font-size: 1.25rem; }
.blog-prose :deep(p) {
  color: var(--ui-text);
  line-height: 1.75;
  margin-bottom: 1.1em;
}
.blog-prose :deep(ul),
.blog-prose :deep(ol) {
  padding-left: 1.5rem;
  margin-bottom: 1.1em;
  line-height: 1.7;
}
.blog-prose :deep(ul) { list-style-type: disc; }
.blog-prose :deep(ol) { list-style-type: decimal; }
.blog-prose :deep(a) {
  color: var(--ui-primary);
  text-decoration: underline;
}
.blog-prose :deep(blockquote) {
  border-left: 3px solid var(--ui-primary);
  padding-left: 1rem;
  color: var(--ui-text-muted);
  font-style: italic;
  margin: 1.25em 0;
}
.blog-prose :deep(code) {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.875em;
  background: color-mix(in srgb, var(--ui-bg-muted) 80%, transparent);
  padding: 0.15em 0.35em;
  border-radius: 0.35rem;
}
.blog-prose :deep(pre) {
  overflow-x: auto;
  padding: 1rem;
  border-radius: 0.75rem;
  border: 1px solid var(--ui-border);
  background: color-mix(in srgb, var(--ui-bg-muted) 70%, transparent);
  margin: 1.25em 0;
}
.blog-prose :deep(pre code) {
  background: transparent;
  padding: 0;
}
.blog-prose :deep(img) {
  max-width: 100%;
  border-radius: 0.75rem;
  margin: 1.25em 0;
}
</style>
