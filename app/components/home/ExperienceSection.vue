<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'

const { t } = useI18n()
const { experiences } = usePortfolio()
</script>

<template>
  <section id="experience" class="py-20 border-b border-default bg-muted/20 scroll-mt-16">
    <UContainer>
      <SectionHeading
        :badge="t('exp.badge')"
        :title="t('exp.title')"
        :subtitle="t('exp.subtitle')"
      />

      <div class="relative space-y-8 before:absolute before:inset-0 before:left-3.5 sm:before:left-5 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary/60 before:via-default before:to-default">
        <div
          v-for="(item, index) in experiences"
          :key="item.id"
          class="relative flex items-start gap-4 sm:gap-6"
        >
          <!-- Timeline Node Marker -->
          <div class="relative z-10 flex h-7 w-7 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-default shadow-xs mt-1">
            <span v-if="item.current" class="animate-ping absolute inline-flex h-4 w-4 rounded-full bg-primary opacity-40" />
            <span class="relative h-2.5 w-2.5 rounded-full bg-primary" />
          </div>

          <!-- Experience Card -->
          <div class="bento-card flex-1 p-6 sm:p-8 shadow-xs">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div>
                <div class="flex items-center gap-2 flex-wrap">
                  <h3 class="text-base sm:text-lg font-bold text-highlighted">
                    {{ t(item.roleKey) }}
                  </h3>
                  <UBadge
                    v-if="item.current"
                    color="primary"
                    variant="solid"
                    size="xs"
                    class="font-mono text-[10px] uppercase"
                  >
                    {{ t('exp.current') }}
                  </UBadge>
                  <UBadge
                    v-else-if="item.badge"
                    color="neutral"
                    variant="subtle"
                    size="xs"
                    class="font-mono text-[10px]"
                  >
                    {{ item.badge }}
                  </UBadge>
                </div>
                <p class="text-xs sm:text-sm font-semibold text-primary mt-0.5">
                  {{ item.company }}
                </p>
              </div>

              <div class="flex items-center gap-3 text-xs text-muted font-mono shrink-0">
                <span class="flex items-center gap-1">
                  <UIcon name="i-lucide-calendar" class="w-3.5 h-3.5" />
                  {{ item.period }}
                </span>
                <span class="flex items-center gap-1">
                  <UIcon name="i-lucide-map-pin" class="w-3.5 h-3.5" />
                  {{ item.location }}
                </span>
              </div>
            </div>

            <p class="text-xs sm:text-sm text-muted leading-relaxed mb-4">
              {{ t(item.descriptionKey) }}
            </p>

            <!-- Key Achievements -->
            <div class="space-y-2 mb-6">
              <div
                v-for="achKey in item.achievementsKeys"
                :key="achKey"
                class="flex items-start gap-2 text-xs sm:text-sm text-muted"
              >
                <UIcon name="i-lucide-arrow-right" class="w-3.5 h-3.5 text-primary shrink-0 mt-1" />
                <span>{{ t(achKey) }}</span>
              </div>
            </div>

            <!-- Tech Stack Badges -->
            <div class="flex flex-wrap gap-1.5 pt-2 border-t border-default">
              <UBadge
                v-for="tech in item.technologies"
                :key="tech"
                color="neutral"
                variant="subtle"
                size="sm"
                class="font-mono text-[11px]"
              >
                {{ tech }}
              </UBadge>
            </div>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>
