<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import { profileData } from '~/data/profile'

const { t, locale } = useI18n()
const localePath = useLocalePath()

const langQuery = computed(() => (locale.value === 'fr' ? '?lang=fr' : ''))

const endpoints = computed(() => [
  { label: '/llms.txt', href: `/llms.txt${langQuery.value}`, desc: locale.value === 'fr' ? 'Index Markdown principal' : 'Primary Markdown index' },
  { label: '/llms-full.txt', href: `/llms-full.txt${langQuery.value}`, desc: locale.value === 'fr' ? 'Portfolio complet en un fichier' : 'Full portfolio in one file' },
  { label: '/raw/about.md', href: `/raw/about.md${langQuery.value}`, desc: locale.value === 'fr' ? 'Profil & bio' : 'Profile & bio' },
  { label: '/raw/experience.md', href: `/raw/experience.md${langQuery.value}`, desc: locale.value === 'fr' ? 'Expériences professionnelles' : 'Work experience' },
  { label: '/raw/projects.md', href: `/raw/projects.md${langQuery.value}`, desc: locale.value === 'fr' ? 'Projets & architectures' : 'Projects & architecture' },
  { label: '/raw/skills.md', href: `/raw/skills.md${langQuery.value}`, desc: locale.value === 'fr' ? 'Compétences & certifications' : 'Skills & certifications' },
  { label: '/raw/articles.md', href: `/raw/articles.md${langQuery.value}`, desc: locale.value === 'fr' ? 'Articles publiés' : 'Published articles' },
  { label: '/raw/legal.md', href: `/raw/legal.md${langQuery.value}`, desc: t('legal.title') }
])

const curlSnippet = computed(() =>
  `curl -H "Accept: text/markdown" https://mystios.vercel.app/${locale.value}/`
)

const { data: preview } = await useFetch<string>('/llms.txt', {
  query: computed(() => ({ lang: locale.value })),
  responseType: 'text'
})

const copiedKey = ref<string | null>(null)

async function copyText(key: string, text: string) {
  if (!import.meta.client || !navigator.clipboard) return
  await navigator.clipboard.writeText(text)
  copiedKey.value = key
  setTimeout(() => {
    if (copiedKey.value === key) copiedKey.value = null
  }, 2000)
}

useSeoMeta({
  title: () => t('agent.title'),
  description: () => t('agent.subtitle'),
  ogTitle: () => `${profileData.name} · ${t('agent.title')}`,
  ogDescription: () => t('agent.subtitle'),
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <div class="py-16 sm:py-24">
    <UContainer class="max-w-4xl">
      <div class="mb-8">
        <UButton
          color="neutral"
          variant="ghost"
          size="sm"
          icon="i-lucide-arrow-left"
          :to="localePath('/')"
          class="cursor-pointer rounded-full"
        >
          {{ t('nav.home') }}
        </UButton>
      </div>

      <SectionHeading
        :badge="t('agent.badge')"
        :title="t('agent.title')"
        :subtitle="t('agent.subtitle')"
      />

      <div class="space-y-6">
        <!-- Content Negotiation -->
        <section class="project-pane p-6 sm:p-8">
          <div class="flex items-center gap-2.5 mb-2">
            <UIcon name="i-lucide-bot" class="w-5 h-5 text-primary" />
            <h2 class="text-xl font-bold tracking-tight text-highlighted">
              {{ t('agent.curl_title') }}
            </h2>
          </div>
          <p class="text-sm text-muted mb-4">
            {{ t('agent.curl_desc') }}
          </p>
          <div class="flex items-center gap-3 rounded-xl bg-muted/40 border border-default/60 p-3.5 font-mono text-xs sm:text-sm text-highlighted overflow-x-auto">
            <code class="flex-1 whitespace-nowrap">{{ curlSnippet }}</code>
            <UButton
              color="neutral"
              variant="outline"
              size="xs"
              :icon="copiedKey === 'curl' ? 'i-lucide-check' : 'i-lucide-copy'"
              class="cursor-pointer shrink-0 rounded-full"
              @click="copyText('curl', curlSnippet)"
            >
              {{ copiedKey === 'curl' ? t('agent.copied') : t('agent.copy') }}
            </UButton>
          </div>
        </section>

        <!-- Raw Endpoints -->
        <section class="project-pane p-6 sm:p-8">
          <div class="flex items-center gap-2.5 mb-5">
            <UIcon name="i-lucide-file-text" class="w-5 h-5 text-primary" />
            <h2 class="text-xl font-bold tracking-tight text-highlighted">
              {{ t('agent.endpoints_title') }}
            </h2>
          </div>

          <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <li
              v-for="ep in endpoints"
              :key="ep.label"
              class="flex items-center justify-between gap-3 rounded-xl bg-muted/30 border border-default/60 px-4 py-3"
            >
              <div class="min-w-0">
                <p class="font-mono text-xs font-semibold text-highlighted truncate">
                  {{ ep.label }}
                </p>
                <p class="text-xs text-muted truncate">
                  {{ ep.desc }}
                </p>
              </div>
              <UButton
                color="neutral"
                variant="ghost"
                size="xs"
                trailing-icon="i-lucide-arrow-up-right"
                :to="ep.href"
                target="_blank"
                rel="noopener noreferrer"
                class="shrink-0 rounded-full"
                :aria-label="`${t('agent.open_raw')} ${ep.label}`"
              />
            </li>
          </ul>
        </section>

        <!-- Live Preview -->
        <section class="project-pane p-6 sm:p-8">
          <div class="flex items-center justify-between gap-4 mb-4">
            <div class="flex items-center gap-2.5">
              <UIcon name="i-lucide-sparkles" class="w-5 h-5 text-primary" />
              <h2 class="text-xl font-bold tracking-tight text-highlighted">
                {{ t('agent.preview_title') }}
              </h2>
            </div>
            <UButton
              v-if="preview"
              color="neutral"
              variant="outline"
              size="xs"
              :icon="copiedKey === 'preview' ? 'i-lucide-check' : 'i-lucide-copy'"
              class="cursor-pointer rounded-full"
              @click="copyText('preview', preview)"
            >
              {{ copiedKey === 'preview' ? t('agent.copied') : t('agent.copy') }}
            </UButton>
          </div>
          <pre class="rounded-xl bg-muted/40 border border-default/60 p-4 text-xs font-mono text-highlighted overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-[32rem]">{{ preview }}</pre>
        </section>
      </div>
    </UContainer>
  </div>
</template>
