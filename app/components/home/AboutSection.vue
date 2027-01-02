<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import SectionContainer from '~/components/common/SectionContainer.vue'

defineProps<{
  embedded?: boolean
}>()

const { t } = useI18n()
</script>

<template>
  <section
    id="about"
    :class="embedded ? 'scroll-mt-20' : 'py-14 sm:py-20 border-b border-default bg-default scroll-mt-16'"
  >
    <SectionContainer :embedded="embedded">
      <SectionHeading
        v-if="!embedded"
        :badge="t('about.badge')"
        :title="t('about.title')"
      />

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
        <!-- Story & Philosophy -->
        <div class="lg:col-span-7 space-y-6 text-muted leading-relaxed text-sm sm:text-base">
          <p class="font-medium text-highlighted text-base sm:text-lg">
            {{ t('about.lead') }}
          </p>
          <p>
            {{ t('about.p1') }}
          </p>
          <p>
            {{ t('about.p2') }}
          </p>

          <!-- Academic Education Card -->
          <div class="bento-card p-5 bg-muted/40 space-y-2 mt-6">
            <div class="flex items-center gap-2 text-highlighted font-semibold text-sm">
              <UIcon name="i-lucide-graduation-cap" class="w-5 h-5 text-primary" />
              <span>{{ t('about.education_title') }}</span>
            </div>
            <p class="text-sm font-medium text-highlighted">
              {{ t('about.education_degree') }}
            </p>
            <p class="text-xs text-muted font-mono">
              {{ t('about.education_school') }}
            </p>
            <p class="text-xs text-muted">
              {{ t('about.education_thesis') }}
            </p>
          </div>
        </div>

        <!-- Highlight Cards -->
        <div class="lg:col-span-5 space-y-4">
          <!-- Quote Card -->
          <div class="bento-card p-6 bg-muted/20 relative overflow-hidden">
            <UIcon name="i-lucide-quote" class="w-12 h-12 text-primary/15 absolute -right-2 -bottom-2 pointer-events-none" />
            <p class="text-sm font-semibold italic text-highlighted mb-3">
              "{{ t('about.quote') }}"
            </p>
            <p class="text-xs font-mono text-primary font-bold">
              — Jugurtha AIT OUFELLA
            </p>
          </div>

          <!-- Boxing / Fun Fact Card -->
          <div class="bento-card p-6 bg-muted/20 space-y-2">
            <div class="flex items-center gap-2">
              <span class="text-xl">🥊</span>
              <h3 class="font-bold text-sm text-highlighted">
                {{ t('about.fun_fact_title') }}
              </h3>
            </div>
            <p class="text-xs sm:text-sm text-muted">
              {{ t('about.fun_fact_desc') }}
            </p>
          </div>

          <!-- Key Craftsmanship Pillars -->
          <div class="bento-card p-6 bg-muted/20 space-y-3">
            <h3 class="font-bold text-sm text-highlighted flex items-center gap-2">
              <UIcon name="i-lucide-shield-check" class="w-4 h-4 text-primary" />
              {{ t('about.craftsmanship_title') }}
            </h3>
            <div class="grid grid-cols-2 gap-2 text-xs">
              <div class="p-2 rounded-lg bg-default border border-default flex items-center gap-1.5 font-medium">
                <UIcon name="i-lucide-check" class="w-3.5 h-3.5 text-primary shrink-0" />
                <span>{{ t('about.pillar_hexagonal') }}</span>
              </div>
              <div class="p-2 rounded-lg bg-default border border-default flex items-center gap-1.5 font-medium">
                <UIcon name="i-lucide-check" class="w-3.5 h-3.5 text-primary shrink-0" />
                <span>{{ t('about.pillar_clean') }}</span>
              </div>
              <div class="p-2 rounded-lg bg-default border border-default flex items-center gap-1.5 font-medium">
                <UIcon name="i-lucide-check" class="w-3.5 h-3.5 text-primary shrink-0" />
                <span>{{ t('about.pillar_tdd') }}</span>
              </div>
              <div class="p-2 rounded-lg bg-default border border-default flex items-center gap-1.5 font-medium">
                <UIcon name="i-lucide-check" class="w-3.5 h-3.5 text-primary shrink-0" />
                <span>{{ t('about.pillar_openapi') }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  </section>
</template>
