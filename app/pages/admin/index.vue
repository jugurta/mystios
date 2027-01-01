<script setup lang="ts">
import { marked } from 'marked'
import { slugify, type BlogArticle } from '~/composables/useBlogArticles'

definePageMeta({
  middleware: ['admin-auth']
})

const { t, locale } = useI18n()
const localePath = useLocalePath()
const { user, signOut } = useAuth()
const {
  isConfigured,
  fetchAllArticles,
  createArticle,
  updateArticle,
  deleteArticle
} = useBlogArticles()

useSeoMeta({
  title: () => t('admin.dashboard_title'),
  robots: 'noindex, nofollow'
})

const articles = ref<BlogArticle[]>([])
const isLoading = ref(true)
const errorMessage = ref('')
const isEditorOpen = ref(false)
const isSaving = ref(false)
const activeTab = ref<'write' | 'preview'>('write')
const editingArticle = ref<BlogArticle | null>(null)
const slugManuallyEdited = ref(false)

const form = reactive({
  title: '',
  slug: '',
  locale: 'en' as 'en' | 'fr',
  excerpt: '',
  tagsText: '',
  cover_image: '',
  content: '',
  published: false
})

const previewHtml = computed(() => {
  return marked.parse(form.content || '') as string
})

watch(() => form.title, (newTitle) => {
  if (!editingArticle.value && !slugManuallyEdited.value) {
    form.slug = slugify(newTitle)
  }
})

function formatError(err: unknown): string {
  if (err instanceof Error) return err.message
  if (err && typeof err === 'object' && 'message' in err) {
    const e = err as { message?: string; details?: string; hint?: string }
    return [e.message, e.details, e.hint].filter(Boolean).join(' — ')
  }
  return String(err)
}

async function loadArticles() {
  if (!isConfigured.value) {
    isLoading.value = false
    return
  }
  isLoading.value = true
  errorMessage.value = ''
  try {
    articles.value = await fetchAllArticles()
  } catch (err) {
    errorMessage.value = formatError(err)
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  loadArticles()
})

function openCreateModal() {
  editingArticle.value = null
  slugManuallyEdited.value = false
  activeTab.value = 'write'
  form.title = ''
  form.slug = ''
  form.locale = locale.value === 'fr' ? 'fr' : 'en'
  form.excerpt = ''
  form.tagsText = ''
  form.cover_image = ''
  form.content = ''
  form.published = false
  errorMessage.value = ''
  isEditorOpen.value = true
}

function openEditModal(article: BlogArticle) {
  editingArticle.value = article
  slugManuallyEdited.value = true
  activeTab.value = 'write'
  form.title = article.title
  form.slug = article.slug
  form.locale = article.locale
  form.excerpt = article.excerpt
  form.tagsText = (article.tags || []).join(', ')
  form.cover_image = article.cover_image || ''
  form.content = article.content
  form.published = article.published
  errorMessage.value = ''
  isEditorOpen.value = true
}

async function handleSave() {
  isSaving.value = true
  errorMessage.value = ''
  const tags = form.tagsText
    .split(',')
    .map(tag => tag.trim())
    .filter(Boolean)

  try {
    if (editingArticle.value) {
      await updateArticle(
        editingArticle.value.id,
        {
          title: form.title.trim(),
          slug: form.slug.trim() || slugify(form.title),
          locale: form.locale,
          excerpt: form.excerpt.trim(),
          tags,
          cover_image: form.cover_image.trim() || null,
          content: form.content,
          published: form.published
        },
        editingArticle.value.published_at
      )
    } else {
      await createArticle({
        title: form.title.trim(),
        slug: form.slug.trim() || slugify(form.title),
        locale: form.locale,
        excerpt: form.excerpt.trim(),
        tags,
        cover_image: form.cover_image.trim() || null,
        content: form.content,
        published: form.published
      })
    }
    isEditorOpen.value = false
    await loadArticles()
  } catch (err) {
    errorMessage.value = formatError(err)
  } finally {
    isSaving.value = false
  }
}

async function togglePublished(article: BlogArticle) {
  errorMessage.value = ''
  try {
    await updateArticle(
      article.id,
      { published: !article.published },
      article.published_at
    )
    await loadArticles()
  } catch (err) {
    errorMessage.value = formatError(err)
  }
}

async function handleDelete(article: BlogArticle) {
  if (!window.confirm(t('admin.confirm_delete'))) return
  errorMessage.value = ''
  try {
    await deleteArticle(article.id)
    await loadArticles()
  } catch (err) {
    errorMessage.value = formatError(err)
  }
}

async function handleSignOut() {
  await signOut()
  await navigateTo(localePath('/admin/login'))
}

function formatDate(iso: string | null) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString(locale.value === 'fr' ? 'fr-FR' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
</script>

<template>
  <section class="py-12 min-h-[80vh]">
    <UContainer class="space-y-8">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-default">
        <div class="space-y-1">
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-pen-line" class="w-5 h-5 text-primary" />
            <h1 class="text-2xl sm:text-3xl font-bold text-highlighted">
              {{ t('admin.dashboard_title') }}
            </h1>
          </div>
          <div v-if="user?.email" class="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-mono font-medium text-primary">
            <UIcon name="i-lucide-mail" class="w-3.5 h-3.5 shrink-0" />
            <span>{{ user.email }}</span>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <UButton
            color="primary"
            variant="solid"
            size="sm"
            icon="i-lucide-plus"
            class="cursor-pointer"
            @click="openCreateModal"
          >
            {{ t('admin.new_article') }}
          </UButton>
          <UButton
            color="neutral"
            variant="outline"
            size="sm"
            icon="i-lucide-book-open"
            :to="localePath('/blog')"
          >
            {{ t('blog.title') }}
          </UButton>
          <UButton
            color="neutral"
            variant="ghost"
            size="sm"
            icon="i-lucide-log-out"
            class="cursor-pointer"
            @click="handleSignOut"
          >
            {{ t('admin.sign_out') }}
          </UButton>
        </div>
      </div>

      <UAlert
        v-if="errorMessage"
        color="error"
        variant="subtle"
        icon="i-lucide-x"
        :description="errorMessage"
      />

      <!-- Editor Panel (Create / Edit) -->
      <div
        v-if="isEditorOpen"
        class="rounded-2xl border border-default bg-default p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div class="flex items-center justify-between">
          <h2 class="text-lg font-bold text-highlighted">
            {{ editingArticle ? t('admin.edit_article') : t('admin.new_article') }}
          </h2>
          <UButton
            color="neutral"
            variant="ghost"
            size="sm"
            icon="i-lucide-x"
            :aria-label="t('admin.cancel')"
            class="cursor-pointer"
            @click="isEditorOpen = false"
          />
        </div>

        <form class="space-y-4" @submit.prevent="handleSave">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <UFormField :label="t('admin.field_title')">
              <UInput v-model="form.title" class="w-full" required />
            </UFormField>

            <UFormField :label="t('admin.field_slug')">
              <UInput
                v-model="form.slug"
                class="w-full font-mono"
                required
                @input="slugManuallyEdited = true"
              />
            </UFormField>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <UFormField :label="t('admin.field_locale')">
              <select
                v-model="form.locale"
                class="w-full rounded-md border border-default bg-default px-3 py-1.5 text-sm text-highlighted focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="en">English (en)</option>
                <option value="fr">Français (fr)</option>
              </select>
            </UFormField>

            <UFormField :label="t('admin.field_tags')">
              <UInput v-model="form.tagsText" placeholder="Java, Spring Boot, Cloud" class="w-full" />
            </UFormField>

            <UFormField :label="t('admin.field_cover')">
              <UInput v-model="form.cover_image" placeholder="https://..." class="w-full" />
            </UFormField>
          </div>

          <UFormField :label="t('admin.field_excerpt')">
            <UTextarea v-model="form.excerpt" :rows="2" class="w-full" />
          </UFormField>

          <!-- Markdown Editor with Write / Preview Toggle -->
          <div class="space-y-2">
            <div class="flex items-center justify-between">
              <label class="text-sm font-medium text-highlighted">
                {{ t('admin.field_content') }}
              </label>
              <div class="inline-flex rounded-lg border border-default p-0.5 bg-muted/40">
                <button
                  type="button"
                  :class="[
                    'px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer',
                    activeTab === 'write' ? 'bg-default text-highlighted shadow-xs' : 'text-muted hover:text-highlighted'
                  ]"
                  @click="activeTab = 'write'"
                >
                  {{ t('admin.tab_write') }}
                </button>
                <button
                  type="button"
                  :class="[
                    'px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer',
                    activeTab === 'preview' ? 'bg-default text-highlighted shadow-xs' : 'text-muted hover:text-highlighted'
                  ]"
                  @click="activeTab = 'preview'"
                >
                  {{ t('admin.tab_preview') }}
                </button>
              </div>
            </div>

            <UTextarea
              v-if="activeTab === 'write'"
              v-model="form.content"
              :rows="12"
              class="w-full font-mono text-sm"
              placeholder="# Heading&#10;&#10;Write your article in Markdown..."
              required
            />
            <div
              v-else
              class="min-h-[16rem] rounded-xl border border-default bg-muted/20 p-5 prose prose-sm dark:prose-invert max-w-none"
            >
              <!-- eslint-disable-next-line vue/no-v-html -->
              <div v-html="previewHtml" />
            </div>
          </div>

          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-default">
            <label class="inline-flex items-center gap-2 cursor-pointer text-sm font-medium text-highlighted">
              <input
                v-model="form.published"
                type="checkbox"
                class="h-4 w-4 rounded border-default accent-primary"
              >
              <span>{{ t('admin.field_published') }}</span>
            </label>

            <div class="flex items-center gap-2">
              <UButton
                type="button"
                color="neutral"
                variant="outline"
                class="cursor-pointer"
                @click="isEditorOpen = false"
              >
                {{ t('admin.cancel') }}
              </UButton>
              <UButton
                type="submit"
                color="primary"
                variant="solid"
                :loading="isSaving"
                class="cursor-pointer"
              >
                {{ editingArticle ? t('admin.save_changes') : t('admin.create_article') }}
              </UButton>
            </div>
          </div>
        </form>
      </div>

      <!-- Articles List -->
      <div v-if="isLoading" class="text-sm text-muted py-8 text-center font-mono">
        Loading...
      </div>

      <div
        v-else-if="articles.length === 0"
        class="rounded-2xl border border-dashed border-default bg-muted/20 p-12 text-center text-sm text-muted"
      >
        {{ t('admin.no_articles') }}
      </div>

      <div v-else class="space-y-3">
        <div
          v-for="article in articles"
          :key="article.id"
          class="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-default bg-default p-5 shadow-xs hover:border-primary/40 transition-colors"
        >
          <div class="space-y-1.5 min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <UBadge
                :color="article.published ? 'primary' : 'neutral'"
                variant="subtle"
                size="xs"
                class="font-mono uppercase"
              >
                {{ article.published ? t('admin.status_published') : t('admin.status_draft') }}
              </UBadge>
              <UBadge color="neutral" variant="outline" size="xs" class="font-mono uppercase">
                {{ article.locale }}
              </UBadge>
              <span class="text-xs font-mono text-muted">
                {{ formatDate(article.published_at || article.updated_at) }}
              </span>
            </div>

            <h2 class="text-base font-bold text-highlighted truncate">
              {{ article.title }}
            </h2>
            <p class="text-xs font-mono text-muted truncate">
              /blog/{{ article.slug }}
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <UButton
              v-if="article.published"
              color="neutral"
              variant="ghost"
              size="xs"
              icon="i-lucide-eye"
              :to="localePath(`/blog/${article.slug}`)"
            />
            <UButton
              color="neutral"
              variant="outline"
              size="xs"
              class="cursor-pointer"
              @click="togglePublished(article)"
            >
              {{ article.published ? t('admin.status_draft') : t('admin.status_published') }}
            </UButton>
            <UButton
              color="neutral"
              variant="outline"
              size="xs"
              icon="i-lucide-pencil"
              class="cursor-pointer"
              @click="openEditModal(article)"
            />
            <UButton
              color="error"
              variant="ghost"
              size="xs"
              icon="i-lucide-trash-2"
              :aria-label="t('admin.delete')"
              class="cursor-pointer"
              @click="handleDelete(article)"
            />
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>
