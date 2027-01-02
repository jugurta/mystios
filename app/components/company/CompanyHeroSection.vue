<script setup lang="ts">
import DualModeBanner from '~/components/common/DualModeBanner.vue'
import MystiosEmblem from '~/components/common/MystiosEmblem.vue'
import { companyServicesData, type ServiceId } from '~/data/company'

const { t } = useI18n()
const localePath = useLocalePath()
const { profile, certifications } = usePortfolio()
const { selectOnlyService } = useServiceInquiry()

const activeCardTab = ref<'emblem' | 'blueprint' | 'pillars'>('emblem')

function quickInquire(serviceId: ServiceId) {
  selectOnlyService(serviceId)
  navigateTo(localePath('/contact'))
}
</script>

<template>
  <section class="relative py-8 sm:py-16 lg:py-22 overflow-hidden border-b border-default bg-default">
    <!-- Subtle Dot Grid & Ambient Glows (GPU-free radial gradients) -->
    <div class="bg-dot-grid absolute inset-0 text-muted/40 pointer-events-none [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_60%,transparent_100%)]" />
    <div class="absolute -top-24 left-1/4 w-[480px] h-[360px] rounded-full pointer-events-none [background:radial-gradient(closest-side,color-mix(in_srgb,var(--ui-primary)_14%,transparent),transparent)]" />
    <div class="absolute bottom-0 right-1/4 w-[380px] h-[280px] rounded-full pointer-events-none [background:radial-gradient(closest-side,color-mix(in_srgb,var(--ui-primary)_10%,transparent),transparent)]" />

    <UContainer class="relative">
      <DualModeBanner />

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
        <!-- Left Column: MYSTIOS Positioning & Actions -->
        <div class="lg:col-span-7 space-y-4 sm:space-y-6 text-left">
          <div class="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full border border-default bg-default/80 backdrop-blur-md shadow-xs">
            <span class="relative flex h-2 w-2">
              <span class="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span class="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span class="text-xs font-medium text-highlighted">
              {{ t('company.hero.status') }}
            </span>
            <span class="text-xs text-muted font-mono hidden sm:inline">
              · {{ t('company.hero.location') }}
            </span>
          </div>

          <div class="space-y-2 sm:space-y-3">
            <p class="text-xs sm:text-sm font-mono uppercase tracking-wider text-primary font-semibold">
              {{ t('company.hero.eyebrow') }}
            </p>
            <h1 class="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-highlighted leading-[1.08]">
              {{ t('company.hero.title') }}
            </h1>
          </div>

          <p class="text-sm sm:text-base text-muted leading-relaxed max-w-xl">
            {{ t('company.hero.subtitle') }}
          </p>

          <div class="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1 sm:pt-2">
            <UButton
              color="primary"
              variant="solid"
              size="lg"
              icon="i-lucide-mail"
              :to="localePath('/contact')"
              class="rounded-full shadow-sm shadow-primary/25"
            >
              {{ t('company.hero.cta_primary') }}
            </UButton>

            <UButton
              color="neutral"
              variant="outline"
              size="lg"
              trailing-icon="i-lucide-arrow-right"
              :to="localePath('/services')"
              class="rounded-full bg-default/80 backdrop-blur-sm"
            >
              {{ t('company.hero.cta_secondary') }}
            </UButton>

            <UButton
              color="neutral"
              variant="ghost"
              size="md"
              icon="i-lucide-layers"
              :to="localePath('/architecture')"
              class="hidden sm:inline-flex rounded-full font-mono text-xs"
            >
              {{ t('company.hero.cta_blueprints') }}
            </UButton>
          </div>
        </div>

        <!-- Right Column: MYSTIOS Emblem Showcase Bento Card + Stats -->
        <div class="lg:col-span-5 space-y-4">
          <div class="bento-card p-4 sm:p-5 shadow-xl space-y-4">
            <div class="flex items-center justify-between gap-2 pb-3 border-b border-default/70">
              <div class="flex items-center gap-2">
                <span class="h-2 w-2 rounded-full bg-primary animate-pulse" />
                <span class="font-mono text-[11px] font-bold tracking-wider text-highlighted">
                  {{ t('company.hero.bento.label') }}
                </span>
              </div>

              <div class="inline-flex rounded-full border border-default bg-muted/50 p-0.5 text-[11px] font-mono">
                <button
                  type="button"
                  :aria-pressed="activeCardTab === 'emblem'"
                  class="px-2.5 py-1 rounded-full transition-colors cursor-pointer"
                  :class="activeCardTab === 'emblem' ? 'bg-primary text-inverted font-semibold' : 'text-muted hover:text-highlighted'"
                  @click="activeCardTab = 'emblem'"
                >
                  {{ t('company.hero.bento.tab_emblem') }}
                </button>
                <button
                  type="button"
                  :aria-pressed="activeCardTab === 'blueprint'"
                  class="px-2.5 py-1 rounded-full transition-colors cursor-pointer"
                  :class="activeCardTab === 'blueprint' ? 'bg-primary text-inverted font-semibold' : 'text-muted hover:text-highlighted'"
                  @click="activeCardTab = 'blueprint'"
                >
                  {{ t('company.hero.bento.tab_blueprint') }}
                </button>
                <button
                  type="button"
                  :aria-pressed="activeCardTab === 'pillars'"
                  class="px-2.5 py-1 rounded-full transition-colors cursor-pointer"
                  :class="activeCardTab === 'pillars' ? 'bg-primary text-inverted font-semibold' : 'text-muted hover:text-highlighted'"
                  @click="activeCardTab = 'pillars'"
                >
                  {{ t('company.hero.bento.tab_pillars') }}
                </button>
              </div>
            </div>

            <!-- Tab 1 (Default): MYSTIOS Spartan + Keyboard/Mouse Emblem -->
            <div
              v-if="activeCardTab === 'emblem'"
              class="relative rounded-xl border border-default/70 bg-gradient-to-br from-muted/50 via-default to-primary/10 px-6 py-3 sm:py-4 overflow-hidden flex flex-col items-center justify-center min-h-[195px] sm:min-h-[250px]"
            >
              <div class="bg-dot-grid absolute inset-0 opacity-35 text-muted pointer-events-none" />
              <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div class="h-44 w-44 rounded-full [background:radial-gradient(closest-side,color-mix(in_srgb,var(--ui-primary)_16%,transparent),transparent)]" />
              </div>

              <div class="relative z-10 w-full max-w-[205px] sm:max-w-[270px]">
                <MystiosEmblem :animated="true" />
              </div>
            </div>

            <!-- Tab 2: Live Stack Architecture -->
            <div
              v-else-if="activeCardTab === 'blueprint'"
              class="relative rounded-xl border border-default/70 bg-gradient-to-br from-muted/50 via-default to-primary/10 p-4 overflow-hidden min-h-[250px] flex flex-col justify-between"
            >
              <div class="bg-dot-grid absolute inset-0 opacity-30 text-muted pointer-events-none" />

              <div class="relative z-10 grid grid-cols-2 gap-3 my-auto">
                <div class="anim-float rounded-xl border border-default bg-default/95 p-3 shadow-sm backdrop-blur-sm space-y-1">
                  <div class="flex items-center justify-between">
                    <UIcon name="i-lucide-globe" class="w-4 h-4 text-primary" />
                    <span class="h-1.5 w-1.5 rounded-full bg-primary" />
                  </div>
                  <p class="text-xs font-bold text-highlighted">{{ t('company.hero.bento.edge_title') }}</p>
                  <p class="text-[10px] font-mono text-muted">{{ t('company.hero.bento.edge_sub') }}</p>
                </div>

                <div class="anim-float-delay rounded-xl border border-primary/40 bg-default/95 p-3 shadow-sm backdrop-blur-sm space-y-1">
                  <div class="flex items-center justify-between">
                    <UIcon name="i-lucide-sparkles" class="w-4 h-4 text-primary" />
                    <span class="font-mono text-[9px] font-semibold text-primary">AI</span>
                  </div>
                  <p class="text-xs font-bold text-highlighted">{{ t('company.hero.bento.ai_title') }}</p>
                  <p class="text-[10px] font-mono text-muted">{{ t('company.hero.bento.ai_sub') }}</p>
                </div>

                <div class="anim-float-delay rounded-xl border border-primary/40 bg-default/95 p-3 shadow-sm backdrop-blur-sm space-y-1">
                  <div class="flex items-center justify-between">
                    <UIcon name="i-lucide-layers" class="w-4 h-4 text-primary" />
                    <span class="font-mono text-[9px] text-muted">HEX</span>
                  </div>
                  <p class="text-xs font-bold text-highlighted">{{ t('company.hero.bento.core_title') }}</p>
                  <p class="text-[10px] font-mono text-muted">{{ t('company.hero.bento.core_sub') }}</p>
                </div>

                <div class="anim-float rounded-xl border border-default bg-default/95 p-3 shadow-sm backdrop-blur-sm space-y-1">
                  <div class="flex items-center justify-between">
                    <UIcon name="i-lucide-cloud" class="w-4 h-4 text-primary" />
                    <span class="font-mono text-[9px] text-primary">IaC</span>
                  </div>
                  <p class="text-xs font-bold text-highlighted">{{ t('company.hero.bento.cloud_title') }}</p>
                  <p class="text-[10px] font-mono text-muted">{{ t('company.hero.bento.cloud_sub') }}</p>
                </div>
              </div>

              <div class="relative z-10 mt-3 flex items-center justify-center">
                <div class="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-default/90 px-3 py-1 font-mono text-[10px] font-semibold text-primary shadow-xs">
                  <span class="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                  <span>{{ t('company.hero.bento.live') }}</span>
                </div>
              </div>
            </div>

            <!-- Tab 3: 6 Pillars Quick Launcher -->
            <div v-else class="grid grid-cols-2 gap-2 min-h-[250px] content-center">
              <button
                v-for="service in companyServicesData"
                :key="service.id"
                type="button"
                class="group/pill text-left rounded-xl border border-default bg-muted/30 p-2.5 hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer"
                @click="quickInquire(service.id)"
              >
                <div class="flex items-center gap-2">
                  <div class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <UIcon :name="service.icon" class="w-3.5 h-3.5" />
                  </div>
                  <span class="text-xs font-semibold text-highlighted group-hover/pill:text-primary transition-colors line-clamp-2 leading-tight">
                    {{ t(service.titleKey) }}
                  </span>
                </div>
              </button>
            </div>

            <div class="pt-1 px-1 flex items-center justify-between text-[11px] text-muted font-mono">
              <span class="font-semibold text-highlighted">{{ t('company.hero.bento.footer_left') }}</span>
              <span class="flex items-center gap-1 text-primary">
                <UIcon name="i-lucide-map-pin" class="w-3.5 h-3.5" />
                {{ t('company.hero.bento.footer_right') }}
              </span>
            </div>
          </div>

          <div class="grid grid-cols-3 gap-3">
            <div class="bento-card p-3.5 text-center">
              <p class="text-xl sm:text-2xl font-extrabold text-highlighted">{{ profile.yearsOfExperience }}+</p>
              <p class="text-[11px] text-muted mt-0.5 leading-tight">{{ t('company.hero.stat_years') }}</p>
            </div>
            <div class="bento-card p-3.5 text-center">
              <p class="text-xl sm:text-2xl font-extrabold text-highlighted">{{ companyServicesData.length }}</p>
              <p class="text-[11px] text-muted mt-0.5 leading-tight">{{ t('company.hero.stat_pillars') }}</p>
            </div>
            <div class="bento-card p-3.5 text-center">
              <p class="text-xl sm:text-2xl font-extrabold text-highlighted">{{ certifications.length }}</p>
              <p class="text-[11px] text-muted mt-0.5 leading-tight">{{ t('company.hero.stat_certs') }}</p>
            </div>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>
