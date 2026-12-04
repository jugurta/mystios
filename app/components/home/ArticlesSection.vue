<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'

const { t } = useI18n()
const { articles } = usePortfolio()
</script>

<template>
  <section id="articles" class="py-20 border-b border-default bg-muted/20 scroll-mt-16">
    <UContainer>
      <SectionHeading
        :badge="t('articles.badge')"
        :title="t('articles.title')"
        :subtitle="t('articles.subtitle')"
      />

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <a
          v-for="article in articles"
          :key="article.id"
          :href="article.url"
          target="_blank"
          rel="noopener noreferrer"
          class="group flex flex-col justify-between rounded-2xl border border-default bg-default p-6 sm:p-8 shadow-xs hover:border-primary/60 hover:shadow-md transition-all duration-200"
        >
          <div class="space-y-3">
            <div class="flex items-center justify-between text-xs font-mono text-muted">
              <span class="flex items-center gap-1.5 font-semibold text-highlighted">
                <UIcon name="i-simple-icons-medium" class="w-3.5 h-3.5 text-primary" />
                {{ article.platform }}
              </span>
              <span>{{ article.date }}</span>
            </div>

            <h3 class="text-base sm:text-lg font-bold text-highlighted group-hover:text-primary transition-colors leading-snug">
              {{ article.title }}
            </h3>

            <p class="text-xs sm:text-sm text-muted leading-relaxed">
              {{ t(article.descriptionKey) }}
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
              {{ t('articles.read_article') }}
              <UIcon name="i-lucide-arrow-right" class="w-3.5 h-3.5" />
            </span>
          </div>
        </a>
      </div>
    </UContainer>
  </section>
</template>
