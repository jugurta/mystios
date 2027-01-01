<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'

const { t } = useI18n()
const { certifications } = usePortfolio()
</script>

<template>
  <section id="certifications" class="py-20 border-b border-default bg-default scroll-mt-16">
    <UContainer>
      <SectionHeading
        :badge="t('certifications.badge')"
        :title="t('certifications.title')"
        :subtitle="t('certifications.subtitle')"
      />

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <a
          v-for="cert in certifications"
          :key="cert.id"
          :href="cert.verificationUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="group flex flex-col items-center justify-between rounded-2xl border border-default bg-muted/20 p-6 text-center hover:border-primary/60 hover:bg-default transition-all duration-200"
        >
          <div class="flex flex-col items-center space-y-4">
            <div class="h-20 w-20 flex items-center justify-center p-1 rounded-xl bg-default border border-default shadow-xs group-hover:scale-105 transition-transform">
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
              <h3 class="text-sm font-bold text-highlighted group-hover:text-primary transition-colors">
                {{ cert.title }}
              </h3>
              <p class="text-xs text-muted">
                {{ cert.issuer }}
              </p>
            </div>
          </div>

          <div class="pt-4 mt-4 border-t border-default w-full flex items-center justify-center gap-1.5 text-xs font-mono font-medium text-primary">
            <span>{{ t('certifications.verify') }}</span>
            <UIcon name="i-lucide-external-link" class="w-3.5 h-3.5" />
          </div>
        </a>
      </div>
    </UContainer>
  </section>
</template>
