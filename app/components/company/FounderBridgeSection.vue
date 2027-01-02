<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'

const { t } = useI18n()
const localePath = useLocalePath()
const { profile } = usePortfolio()
const { setMode } = useSiteMode()
const router = useRouter()

const pillars = computed(() => [
  t('company.founder.pillar_1'),
  t('company.founder.pillar_2'),
  t('company.founder.pillar_3'),
  t('company.founder.pillar_4')
])

function openDeveloperView() {
  setMode('developer')
  router.push(localePath({ path: '/', query: { mode: 'developer' } }))
}
</script>

<template>
  <section id="founder" class="py-20 border-b border-default bg-muted/15 scroll-mt-16">
    <UContainer class="space-y-12">
      <SectionHeading
        :badge="t('company.founder.badge')"
        :title="t('company.founder.title')"
      />

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div class="lg:col-span-7 space-y-5 text-muted leading-relaxed text-sm sm:text-base">
          <p class="font-medium text-highlighted text-base sm:text-lg">
            {{ t('company.founder.lead') }}
          </p>
          <p>{{ t('company.founder.p1') }}</p>
          <p>{{ t('company.founder.p2') }}</p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            <div
              v-for="pillar in pillars"
              :key="pillar"
              class="p-3 rounded-xl bg-default border border-default flex items-center gap-2 text-xs font-semibold text-highlighted"
            >
              <UIcon name="i-lucide-check-circle-2" class="w-4 h-4 text-primary shrink-0" />
              <span>{{ pillar }}</span>
            </div>
          </div>
        </div>

        <!-- Founder Developer Bridge Card -->
        <div class="lg:col-span-5 space-y-4">
          <div class="bento-card p-6 bg-default/90 space-y-5">
            <div class="flex items-center gap-4">
              <div class="relative h-16 w-16 shrink-0 rounded-2xl border border-default bg-muted/60 overflow-hidden shadow-xs">
                <img
                  :src="profile.avatar"
                  :alt="profile.name"
                  width="64"
                  height="64"
                  class="h-full w-full object-cover"
                  loading="lazy"
                >
              </div>
              <div class="min-w-0">
                <h3 class="text-base font-bold text-highlighted truncate">
                  {{ profile.name }}
                </h3>
                <p class="text-xs font-mono text-primary font-semibold">
                  {{ t('company.founder.role') }}
                </p>
                <p class="text-[11px] text-muted flex items-center gap-1 mt-1">
                  <UIcon name="i-lucide-graduation-cap" class="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>{{ t('company.founder.education_label') }}</span>
                </p>
              </div>
            </div>

            <div class="relative overflow-hidden rounded-xl border border-default bg-muted/30 p-4">
              <UIcon name="i-lucide-quote" class="w-10 h-10 text-primary/15 absolute -right-1 -bottom-1 pointer-events-none" />
              <p class="text-xs sm:text-sm italic font-medium text-highlighted">
                "{{ t('about.quote') }}"
              </p>
            </div>

            <!-- Direct Jump Links to Developer Side -->
            <div class="space-y-2.5 pt-1">
              <UButton
                color="primary"
                variant="solid"
                size="sm"
                icon="i-lucide-code-2"
                trailing-icon="i-lucide-arrow-right"
                class="w-full justify-center rounded-full cursor-pointer"
                @click="openDeveloperView"
              >
                {{ t('company.founder.open_developer') }}
              </UButton>

              <div class="grid grid-cols-3 gap-2">
                <UButton
                  color="neutral"
                  variant="outline"
                  size="xs"
                  icon="i-lucide-file-text"
                  :to="localePath('/cv')"
                  class="justify-center font-mono"
                >
                  {{ t('company.founder.open_cv') }}
                </UButton>
                <UButton
                  color="neutral"
                  variant="outline"
                  size="xs"
                  icon="i-lucide-sparkles"
                  :to="localePath('/ai')"
                  class="justify-center font-mono"
                >
                  {{ t('company.founder.open_ai') }}
                </UButton>
                <UButton
                  color="neutral"
                  variant="outline"
                  size="xs"
                  icon="i-lucide-gamepad-2"
                  :to="localePath('/game')"
                  class="justify-center font-mono"
                >
                  {{ t('company.founder.open_game') }}
                </UButton>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Architecture Blueprints Callout -->
      <div class="project-pane p-6 sm:p-8 relative overflow-hidden">
        <div class="bg-dot-grid absolute inset-0 opacity-25 text-muted pointer-events-none" />
        <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div class="space-y-2 max-w-2xl">
            <UBadge color="primary" variant="subtle" size="sm" class="font-mono uppercase tracking-wider rounded-full">
              <UIcon name="i-lucide-sparkles" class="w-3 h-3 mr-1" />
              {{ t('company.founder.arch_banner_badge') }}
            </UBadge>
            <h3 class="text-xl sm:text-2xl font-bold tracking-tight text-highlighted">
              {{ t('company.founder.arch_banner_title') }}
            </h3>
            <p class="text-sm text-muted leading-relaxed">
              {{ t('company.founder.arch_banner_desc') }}
            </p>
          </div>

          <UButton
            color="primary"
            variant="solid"
            size="lg"
            icon="i-lucide-layers"
            trailing-icon="i-lucide-arrow-right"
            :to="localePath('/architecture')"
            class="rounded-full shrink-0 self-start lg:self-center shadow-sm shadow-primary/25"
          >
            {{ t('company.founder.arch_banner_cta') }}
          </UButton>
        </div>
      </div>
    </UContainer>
  </section>
</template>
