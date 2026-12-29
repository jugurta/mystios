<script setup lang="ts">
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

        <div class="pt-4 border-t border-default whitespace-pre-line text-default leading-relaxed">
          {{ post.content }}
        </div>
      </article>
    </UContainer>
  </section>
</template>
