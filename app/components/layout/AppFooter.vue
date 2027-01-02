<script setup lang="ts">
import BrandMark from '~/components/common/BrandMark.vue'

const { t } = useI18n()
const localePath = useLocalePath()
const currentYear = new Date().getFullYear()

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="border-t border-default bg-muted/20 pt-10 pb-24 lg:py-12 transition-colors print:hidden">
    <UContainer class="space-y-8">
      <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-default">
        <div class="space-y-2.5">
          <div class="flex flex-wrap items-center gap-2.5">
            <BrandMark size="sm" />
            <span class="font-extrabold text-base tracking-tight text-highlighted">MYSTIOS</span>
            <UBadge color="primary" variant="subtle" size="sm" class="font-mono text-[11px]">
              Jugurtha AIT OUFELLA
            </UBadge>
          </div>
          <p class="text-xs text-muted max-w-md">
            {{ t('footer.tagline') }}
          </p>
          <div class="flex flex-wrap items-center gap-x-2.5 gap-y-2 text-xs font-mono text-muted pt-1">
            <NuxtLink :to="localePath('/')" class="inline-flex min-h-6 items-center py-0.5 hover:text-primary transition-colors">
              {{ t('nav.company') }}
            </NuxtLink>
            <span aria-hidden="true">·</span>
            <NuxtLink :to="localePath('/services')" class="inline-flex min-h-6 items-center py-0.5 hover:text-primary transition-colors">
              {{ t('nav.services') }}
            </NuxtLink>
            <span aria-hidden="true">·</span>
            <NuxtLink :to="localePath('/projects')" class="inline-flex min-h-6 items-center py-0.5 hover:text-primary transition-colors">
              {{ t('nav.projects') }}
            </NuxtLink>
            <span aria-hidden="true">·</span>
            <NuxtLink :to="localePath('/experience')" class="inline-flex min-h-6 items-center py-0.5 hover:text-primary transition-colors">
              {{ t('nav.experience') }}
            </NuxtLink>
            <span aria-hidden="true">·</span>
            <NuxtLink :to="localePath('/skills')" class="inline-flex min-h-6 items-center py-0.5 hover:text-primary transition-colors">
              {{ t('nav.skills') }}
            </NuxtLink>
            <span aria-hidden="true">·</span>
            <NuxtLink :to="localePath('/blog')" class="inline-flex min-h-6 items-center py-0.5 hover:text-primary transition-colors">
              {{ t('nav.blog') }}
            </NuxtLink>
            <span aria-hidden="true">·</span>
            <NuxtLink :to="localePath('/architecture')" class="inline-flex min-h-6 items-center py-0.5 hover:text-primary transition-colors">
              {{ t('nav.architecture') }}
            </NuxtLink>
            <span aria-hidden="true">·</span>
            <NuxtLink :to="localePath('/cv')" class="inline-flex min-h-6 items-center py-0.5 hover:text-primary transition-colors">
              {{ t('nav.cv') }}
            </NuxtLink>
            <span aria-hidden="true">·</span>
            <NuxtLink :to="localePath('/contact')" class="inline-flex min-h-6 items-center py-0.5 hover:text-primary transition-colors">
              {{ t('nav.contact') }}
            </NuxtLink>
          </div>
        </div>

        <!-- Social Media Badges -->
        <div class="flex items-center gap-2">
          <UButton
            color="neutral"
            variant="outline"
            size="sm"
            icon="i-simple-icons-github"
            to="https://github.com/jugurta"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          />
          <UButton
            color="neutral"
            variant="outline"
            size="sm"
            icon="i-simple-icons-linkedin"
            to="https://www.linkedin.com/in/jugurtha-aitoufella/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          />
          <UButton
            color="neutral"
            variant="outline"
            size="sm"
            icon="i-simple-icons-medium"
            to="https://medium.com/@jugurtha.aitoufella"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Medium"
          />
          <UButton
            color="neutral"
            variant="outline"
            size="sm"
            icon="i-lucide-arrow-up"
            :aria-label="t('footer.back_to_top')"
            class="cursor-pointer ml-2"
            @click="scrollToTop"
          />
        </div>
      </div>

      <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        <div class="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
          <p>
            © {{ currentYear }} MYSTIOS · Jugurtha AIT OUFELLA. {{ t('footer.rights') }}
          </p>
          <span aria-hidden="true">·</span>
          <NuxtLink
            :to="localePath('/mentions-legales')"
            class="hover:text-highlighted underline-offset-4 hover:underline transition-colors"
          >
            {{ t('footer.legal_notice') }}
          </NuxtLink>
          <span aria-hidden="true">·</span>
          <NuxtLink
            :to="localePath('/agent')"
            class="hover:text-highlighted underline-offset-4 hover:underline transition-colors"
          >
            {{ t('footer.agent_mode') }}
          </NuxtLink>
        </div>
        <p class="font-mono">
          {{ t('footer.built_with') }}
        </p>
      </div>
    </UContainer>
  </footer>
</template>
