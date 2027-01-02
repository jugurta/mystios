<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import SectionContainer from '~/components/common/SectionContainer.vue'

defineProps<{
  embedded?: boolean
}>()

const { t } = useI18n()
const { certifications } = usePortfolio()
</script>

<template>
  <section
    id="certifications"
    :class="embedded ? 'scroll-mt-20' : 'py-14 sm:py-20 border-b border-default bg-default scroll-mt-16'"
  >
    <SectionContainer :embedded="embedded">
      <SectionHeading
        v-if="!embedded"
        :badge="t('certifications.badge')"
        :title="t('certifications.title')"
        :subtitle="t('certifications.subtitle')"
      />

      <div class="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
        <a
          v-for="cert in certifications"
          :key="cert.id"
          :href="cert.verificationUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="group flex flex-col items-center justify-between rounded-2xl border border-default bg-muted/20 p-3.5 sm:p-6 text-center hover:border-primary/60 hover:bg-default transition-all duration-200"
        >
          <div class="flex flex-col items-center space-y-2.5 sm:space-y-4">
            <div class="h-14 w-14 sm:h-20 sm:w-20 flex items-center justify-center p-1 rounded-xl bg-default border border-default shadow-xs group-hover:scale-105 transition-transform">
              <img
                :src="cert.badgeImage"
                :alt="cert.title"
                width="72"
                height="72"
                class="max-h-full max-w-full object-contain"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div class="space-y-1">
              <h3 class="text-xs sm:text-sm font-bold text-highlighted group-hover:text-primary transition-colors leading-snug">
                {{ cert.title }}
              </h3>
              <p class="text-[11px] sm:text-xs text-muted">
                {{ cert.issuer }}
              </p>
            </div>
          </div>

          <div class="pt-3 mt-3 sm:pt-4 sm:mt-4 border-t border-default w-full flex items-center justify-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs font-mono font-medium text-primary">
            <span class="truncate">{{ t('certifications.verify') }}</span>
            <UIcon name="i-lucide-external-link" class="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
          </div>
        </a>
      </div>
    </SectionContainer>
  </section>
</template>
