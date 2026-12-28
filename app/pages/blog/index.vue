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

const { t, locale } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('blog.title'),
  description: () => t('blog.subtitle')
})

const searchQuery = ref('')
const selectedTag = ref<string | null>(null)

const { data: posts, pending, error } = await useFetch<BlogPost[]>('/api/blogs', {
  default: () => []
})

const availableTags = computed(() => {
  const set = new Set<string>()
  for (const post of posts.value || []) {
    for (const tag of post.tags || []) {
      set.add(tag)
    }
  }
  return Array.from(set).sort()
})

const filteredPosts = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return (posts.value || []).filter((post) => {
    const matchesTag = !selectedTag.value || post.tags.includes(selectedTag.value)
    const matchesQuery = !q
      || post.title.toLowerCase().includes(q)
      || post.excerpt.toLowerCase().includes(q)
      || post.tags.some((tag) => tag.toLowerCase().includes(q))
    return matchesTag && matchesQuery
  })
})

function formatDate(dateStr: string | null) {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString(locale.value === 'fr' ? 'fr-FR' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
</script>

<template>
  <section class="py-16 sm:py-20 min-h-[75vh]">
    <UContainer>
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
        <div class="space-y-3 max-w-2xl">
          <UBadge color="primary" variant="subtle" size="sm" class="font-mono">
            {{ t('blog.badge') }}
          </UBadge>
          <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-highlighted">
            {{ t('blog.title') }}
          </h1>
          <p class="text-sm sm:text-base text-muted leading-relaxed">
            {{ t('blog.subtitle') }}
          </p>
        </div>

        <UButton
          color="neutral"
          variant="outline"
          size="sm"
          icon="i-lucide-pen-line"
          :to="localePath('/admin')"
          class="self-start sm:self-auto"
        >
          {{ t('blog.admin_console') }}
        </UButton>
      </div>

      <!-- Search & Tag Filters -->
      <div class="flex flex-col gap-4 mb-10">
        <div class="max-w-md">
          <UInput
            v-model="searchQuery"
            icon="i-lucide-search"
            :placeholder="t('blog.search_placeholder')"
            size="md"
          />
        </div>

        <div v-if="availableTags.length" class="flex flex-wrap items-center gap-2">
          <UButton
            size="xs"
            :color="selectedTag === null ? 'primary' : 'neutral'"
            :variant="selectedTag === null ? 'solid' : 'subtle'"
            @click="selectedTag = null"
          >
            {{ t('blog.all_tags') }}
          </UButton>
          <UButton
            v-for="tag in availableTags"
            :key="tag"
            size="xs"
            :color="selectedTag === tag ? 'primary' : 'neutral'"
            :variant="selectedTag === tag ? 'solid' : 'subtle'"
            @click="selectedTag = selectedTag === tag ? null : tag"
          >
            {{ tag }}
          </UButton>
        </div>
      </div>

      <div v-if="pending" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="i in 3"
          :key="i"
          class="h-64 rounded-2xl border border-default bg-muted/30 animate-pulse"
        />
      </div>

      <UAlert
        v-else-if="error"
        color="error"
        variant="subtle"
        icon="i-lucide-info"
        :title="t('blog.error_title')"
        :description="t('blog.error_desc')"
      />

      <div
        v-else-if="!filteredPosts.length"
        class="rounded-2xl border border-dashed border-default bg-muted/10 p-12 text-center space-y-3"
      >
        <UIcon name="i-lucide-book-open" class="w-10 h-10 text-muted mx-auto" />
        <h2 class="text-lg font-bold text-highlighted">
          {{ t('blog.empty_title') }}
        </h2>
        <p class="text-sm text-muted max-w-md mx-auto">
          {{ t('blog.empty_desc') }}
        </p>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <NuxtLink
          v-for="post in filteredPosts"
          :key="post.id"
          :to="localePath(`/blog/${post.slug}`)"
          class="group flex flex-col justify-between rounded-2xl border border-default bg-default overflow-hidden shadow-xs hover:border-primary/60 hover:shadow-md transition-all duration-200"
        >
          <div>
            <div v-if="post.coverImage" class="aspect-video w-full overflow-hidden bg-muted">
              <img
                :src="post.coverImage"
                :alt="post.title"
                class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
            </div>

            <div class="p-6 space-y-3">
              <div class="flex items-center justify-between gap-2 text-xs font-mono text-muted">
                <span class="inline-flex items-center gap-1">
                  <UIcon name="i-lucide-calendar" class="w-3.5 h-3.5" />
                  {{ formatDate(post.publishedAt || post.createdAt) }}
                </span>
                <span class="inline-flex items-center gap-1">
                  <UIcon name="i-lucide-clock" class="w-3.5 h-3.5" />
                  {{ estimateReadingTime(post.content) }} {{ t('blog.min_read') }}
                </span>
              </div>

              <h2 class="text-lg font-bold text-highlighted group-hover:text-primary transition-colors leading-snug line-clamp-2">
                {{ post.title }}
              </h2>

              <p class="text-sm text-muted leading-relaxed line-clamp-3">
                {{ post.excerpt || post.content.slice(0, 140) }}
              </p>
            </div>
          </div>

          <div class="px-6 pb-6 pt-4 border-t border-default flex items-center justify-between gap-3">
            <div class="flex flex-wrap gap-1.5">
              <UBadge
                v-for="tag in post.tags.slice(0, 3)"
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
