<script setup lang="ts">
import { renderMarkdown } from '~/utils/markdown'

definePageMeta({
  middleware: 'admin'
})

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
  title: () => t('admin.console_title')
})

const { data: posts, refresh, error: loadError } = await useFetch<BlogPost[]>('/api/admin/blogs', {
  default: () => []
})

const isEditing = ref(false)
const editingId = ref<string | null>(null)
const saving = ref(false)
const feedback = ref<{ type: 'success' | 'error'; message: string } | null>(null)

const form = reactive({
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  coverImage: '',
  tagsInput: '',
  locale: 'en',
  published: false
})

const stats = computed(() => {
  const list = posts.value || []
  const published = list.filter((p) => p.published).length
  return {
    total: list.length,
    published,
    drafts: list.length - published
  }
})

const previewHtml = computed(() => renderMarkdown(form.content))

function slugifyClient(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

watch(() => form.title, (newTitle) => {
  if (!editingId.value) {
    form.slug = slugifyClient(newTitle)
  }
})

function openNewPost() {
  editingId.value = null
  form.title = ''
  form.slug = ''
  form.excerpt = ''
  form.content = ''
  form.coverImage = ''
  form.tagsInput = ''
  form.locale = locale.value === 'fr' ? 'fr' : 'en'
  form.published = false
  feedback.value = null
  isEditing.value = true
}

function openEditPost(post: BlogPost) {
  editingId.value = post.id
  form.title = post.title
  form.slug = post.slug
  form.excerpt = post.excerpt
  form.content = post.content
  form.coverImage = post.coverImage || ''
  form.tagsInput = (post.tags || []).join(', ')
  form.locale = post.locale || 'en'
  form.published = post.published
  feedback.value = null
  isEditing.value = true
}

function closeEditor() {
  isEditing.value = false
  editingId.value = null
}

async function savePost() {
  if (!form.title.trim() || !form.content.trim()) {
    feedback.value = { type: 'error', message: t('admin.validation_required') }
    return
  }

  saving.value = true
  feedback.value = null

  const payload = {
    title: form.title.trim(),
    slug: form.slug.trim() || undefined,
    excerpt: form.excerpt.trim(),
    content: form.content,
    coverImage: form.coverImage.trim() || null,
    tags: form.tagsInput.split(',').map((s) => s.trim()).filter(Boolean),
    locale: form.locale,
    published: form.published
  }

  try {
    if (editingId.value) {
      await $fetch(`/api/admin/blogs/${editingId.value}`, {
        method: 'PUT',
        body: payload
      })
    } else {
      await $fetch('/api/admin/blogs', {
        method: 'POST',
        body: payload
      })
    }
    await refresh()
    feedback.value = { type: 'success', message: t('admin.saved_success') }
    isEditing.value = false
    editingId.value = null
  } catch (err: unknown) {
    const fetchErr = err as { data?: { statusMessage?: string }; statusMessage?: string }
    feedback.value = {
      type: 'error',
      message: fetchErr?.data?.statusMessage || fetchErr?.statusMessage || t('admin.save_error')
    }
  } finally {
    saving.value = false
  }
}

async function togglePublish(post: BlogPost) {
  try {
    await $fetch(`/api/admin/blogs/${post.id}`, {
      method: 'PUT',
      body: { published: !post.published }
    })
    await refresh()
  } catch {
    feedback.value = { type: 'error', message: t('admin.save_error') }
  }
}

async function deletePost(post: BlogPost) {
  if (!confirm(t('admin.confirm_delete'))) return
  try {
    await $fetch(`/api/admin/blogs/${post.id}`, {
      method: 'DELETE'
    })
    await refresh()
  } catch {
    feedback.value = { type: 'error', message: t('admin.delete_error') }
  }
}

async function logout() {
  await $fetch('/api/auth/logout', { method: 'POST' })
  await navigateTo(localePath('/admin/login'))
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString(locale.value === 'fr' ? 'fr-FR' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
</script>

<template>
  <section class="py-12 sm:py-16 min-h-[80vh]">
    <UContainer>
      <!-- Top Bar -->
      <div class="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-default">
        <div class="space-y-1">
          <h1 class="text-2xl sm:text-3xl font-extrabold text-highlighted">
            {{ t('admin.console_title') }}
          </h1>
          <p class="text-xs sm:text-sm text-muted">
            {{ t('admin.console_subtitle') }}
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <UButton
            color="neutral"
            variant="outline"
            size="sm"
            icon="i-lucide-book-open"
            :to="localePath('/blog')"
          >
            {{ t('admin.view_blog') }}
          </UButton>
          <UButton
            v-if="!isEditing"
            color="primary"
            size="sm"
            icon="i-lucide-plus"
            @click="openNewPost"
          >
            {{ t('admin.new_post') }}
          </UButton>
          <UButton
            color="neutral"
            variant="ghost"
            size="sm"
            icon="i-lucide-log-out"
            @click="logout"
          >
            {{ t('admin.logout') }}
          </UButton>
        </div>
      </div>

      <UAlert
        v-if="feedback"
        :color="feedback.type === 'success' ? 'success' : 'error'"
        variant="subtle"
        :title="feedback.message"
        class="mb-6"
      />

      <UAlert
        v-if="loadError"
        color="error"
        variant="subtle"
        icon="i-lucide-info"
        :title="t('admin.load_error')"
        class="mb-6"
      />

      <!-- Editor View -->
      <div v-if="isEditing" class="space-y-6">
        <div class="flex items-center justify-between gap-4">
          <h2 class="text-xl font-bold text-highlighted">
            {{ editingId ? t('admin.edit_post') : t('admin.new_post') }}
          </h2>
          <div class="flex items-center gap-2">
            <UButton color="neutral" variant="ghost" size="sm" @click="closeEditor">
              {{ t('admin.cancel') }}
            </UButton>
            <UButton
              color="primary"
              size="sm"
              icon="i-lucide-save"
              :loading="saving"
              @click="savePost"
            >
              {{ t('admin.save') }}
            </UButton>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-highlighted">{{ t('admin.field_title') }}</label>
            <UInput v-model="form.title" placeholder="My awesome engineering post" class="w-full" />
          </div>
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-highlighted">{{ t('admin.field_slug') }}</label>
            <UInput v-model="form.slug" placeholder="my-awesome-engineering-post" class="w-full font-mono" />
          </div>
          <div class="space-y-1.5 md:col-span-2">
            <label class="text-xs font-semibold text-highlighted">{{ t('admin.field_excerpt') }}</label>
            <UInput v-model="form.excerpt" placeholder="Short summary shown on the blog index" class="w-full" />
          </div>
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-highlighted">{{ t('admin.field_tags') }}</label>
            <UInput v-model="form.tagsInput" placeholder="Java, Spring Boot, Architecture" class="w-full" />
          </div>
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-highlighted">{{ t('admin.field_cover') }}</label>
            <UInput v-model="form.coverImage" placeholder="https://..." class="w-full" />
          </div>
          <div class="flex items-center gap-6 md:col-span-2 pt-1">
            <label class="flex items-center gap-2 text-xs font-semibold text-highlighted cursor-pointer">
              <input v-model="form.published" type="checkbox" class="rounded border-default accent-primary w-4 h-4" />
              {{ t('admin.field_published') }}
            </label>
            <label class="flex items-center gap-2 text-xs font-semibold text-highlighted">
              <UIcon name="i-lucide-globe" class="w-3.5 h-3.5" />
              <select
                v-model="form.locale"
                class="rounded-md border border-default bg-default px-2 py-1 text-xs text-highlighted"
              >
                <option value="en">EN</option>
                <option value="fr">FR</option>
              </select>
            </label>
          </div>
        </div>

        <!-- Split-pane Markdown Editor & Live Preview -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-highlighted">{{ t('admin.field_content') }}</label>
            <textarea
              v-model="form.content"
              rows="20"
              placeholder="# Hello World&#10;&#10;Write your article in **Markdown**..."
              class="w-full rounded-xl border border-default bg-default p-4 font-mono text-sm text-highlighted focus:outline-none focus:ring-2 focus:ring-primary/40 resize-y"
            />
          </div>
          <div class="space-y-1.5">
            <span class="text-xs font-semibold text-highlighted block">{{ t('admin.preview') }}</span>
            <div
              class="blog-prose min-h-[420px] max-h-[600px] overflow-y-auto rounded-xl border border-default bg-muted/10 p-5 text-sm"
              v-html="previewHtml || `<p class='text-muted'>${t('admin.preview_empty')}</p>`"
            />
          </div>
        </div>
      </div>

      <!-- List View -->
      <div v-else class="space-y-8">
        <!-- Stats Row -->
        <div class="grid grid-cols-3 gap-4">
          <div class="rounded-2xl border border-default bg-default p-5">
            <p class="text-xs font-mono text-muted">{{ t('admin.stat_total') }}</p>
            <p class="text-2xl font-extrabold text-highlighted mt-1">{{ stats.total }}</p>
          </div>
          <div class="rounded-2xl border border-default bg-default p-5">
            <p class="text-xs font-mono text-muted">{{ t('admin.stat_published') }}</p>
            <p class="text-2xl font-extrabold text-primary mt-1">{{ stats.published }}</p>
          </div>
          <div class="rounded-2xl border border-default bg-default p-5">
            <p class="text-xs font-mono text-muted">{{ t('admin.stat_drafts') }}</p>
            <p class="text-2xl font-extrabold text-highlighted mt-1">{{ stats.drafts }}</p>
          </div>
        </div>

        <div
          v-if="!posts.length"
          class="rounded-2xl border border-dashed border-default bg-muted/10 p-12 text-center space-y-3"
        >
          <UIcon name="i-lucide-pen-line" class="w-10 h-10 text-muted mx-auto" />
          <p class="text-sm text-muted">{{ t('admin.no_posts') }}</p>
          <UButton color="primary" size="sm" icon="i-lucide-plus" @click="openNewPost">
            {{ t('admin.new_post') }}
          </UButton>
        </div>

        <div v-else class="space-y-3">
          <div
            v-for="post in posts"
            :key="post.id"
            class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-default bg-default p-5"
          >
            <div class="space-y-1.5 min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <UBadge
                  :color="post.published ? 'success' : 'warning'"
                  variant="subtle"
                  size="xs"
                >
                  {{ post.published ? t('admin.published') : t('admin.draft') }}
                </UBadge>
                <UBadge color="neutral" variant="outline" size="xs" class="font-mono uppercase">
                  {{ post.locale }}
                </UBadge>
                <span class="text-xs font-mono text-muted">
                  {{ formatDate(post.updatedAt) }}
                </span>
              </div>
              <h3 class="text-base font-bold text-highlighted truncate">
                {{ post.title }}
              </h3>
              <p class="text-xs font-mono text-muted truncate">
                /blog/{{ post.slug }}
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <UButton
                v-if="post.published"
                color="neutral"
                variant="ghost"
                size="xs"
                icon="i-lucide-external-link"
                :to="localePath(`/blog/${post.slug}`)"
                target="_blank"
              >
                {{ t('admin.view') }}
              </UButton>
              <UButton
                color="neutral"
                variant="outline"
                size="xs"
                :icon="post.published ? 'i-lucide-eye-off' : 'i-lucide-eye'"
                @click="togglePublish(post)"
              >
                {{ post.published ? t('admin.unpublish') : t('admin.publish') }}
              </UButton>
              <UButton
                color="primary"
                variant="soft"
                size="xs"
                icon="i-lucide-edit-3"
                @click="openEditPost(post)"
              >
                {{ t('admin.edit') }}
              </UButton>
              <UButton
                color="error"
                variant="ghost"
                size="xs"
                icon="i-lucide-trash-2"
                @click="deletePost(post)"
              />
            </div>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>

<style scoped>
.blog-prose :deep(h1),
.blog-prose :deep(h2),
.blog-prose :deep(h3) {
  color: var(--ui-text-highlighted);
  font-weight: 700;
  margin-top: 1.25em;
  margin-bottom: 0.4em;
}
.blog-prose :deep(h1) { font-size: 1.5rem; }
.blog-prose :deep(h2) { font-size: 1.25rem; }
.blog-prose :deep(p) { margin-bottom: 0.9em; line-height: 1.65; }
.blog-prose :deep(ul) { list-style-type: disc; padding-left: 1.25rem; margin-bottom: 0.9em; }
.blog-prose :deep(ol) { list-style-type: decimal; padding-left: 1.25rem; margin-bottom: 0.9em; }
.blog-prose :deep(pre) {
  overflow-x: auto;
  padding: 0.75rem;
  border-radius: 0.5rem;
  background: color-mix(in srgb, var(--ui-bg-muted) 80%, transparent);
  margin: 0.9em 0;
}
.blog-prose :deep(code) {
  font-family: ui-monospace, monospace;
  font-size: 0.85em;
}
</style>
