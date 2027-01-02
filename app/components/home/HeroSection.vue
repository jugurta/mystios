<script setup lang="ts">
import SkillsRadarPolygon from '~/components/home/SkillsRadarPolygon.vue'
import DualModeBanner from '~/components/common/DualModeBanner.vue'

const { t } = useI18n()
const localePath = useLocalePath()
const { profile, certifications } = usePortfolio()
const { setMode } = useSiteMode()
const router = useRouter()

function switchToCompany() {
  setMode('company')
  router.push(localePath('/'))
}
</script>

<template>
  <section class="relative py-8 sm:py-18 lg:py-24 overflow-hidden border-b border-default bg-default">
    <!-- Subtle Dot Grid & Ambient Glows (GPU-free radial gradients) -->
    <div class="bg-dot-grid absolute inset-0 text-muted/40 pointer-events-none [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_60%,transparent_100%)]" />
    <div class="absolute -top-24 left-1/4 w-[480px] h-[360px] rounded-full pointer-events-none [background:radial-gradient(closest-side,color-mix(in_srgb,var(--ui-primary)_14%,transparent),transparent)]" />
    <div class="absolute bottom-0 right-1/4 w-[380px] h-[280px] rounded-full pointer-events-none [background:radial-gradient(closest-side,color-mix(in_srgb,var(--ui-primary)_10%,transparent),transparent)]" />

    <UContainer class="relative">
      <DualModeBanner />

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
        <!-- Left Column: Copy & Actions -->
        <div class="lg:col-span-7 space-y-4 sm:space-y-6 text-left">
          <!-- Availability Badge -->
          <div class="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full border border-default bg-default/80 backdrop-blur-md shadow-xs">
            <span class="relative flex h-2 w-2">
              <span class="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span class="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span class="text-xs font-medium text-highlighted">
              {{ t('hero.status') }}
            </span>
            <span class="text-xs text-muted font-mono hidden sm:inline">
              · {{ t('hero.location') }}
            </span>
          </div>

          <!-- Headline -->
          <div class="space-y-2 sm:space-y-3">
            <p class="text-sm sm:text-base font-mono text-primary font-semibold">
              {{ t('hero.greeting') }} {{ t('hero.im') }}
            </p>
            <h1 class="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-highlighted leading-[1.08]">
              {{ profile.name }}
            </h1>
            <p class="text-base sm:text-xl font-medium text-muted">
              {{ t('hero.title') }}
            </p>
          </div>

          <!-- Bio / Pitch -->
          <p class="text-sm sm:text-base text-muted leading-relaxed max-w-xl">
            {{ t('hero.subtitle') }}
          </p>

          <!-- CTAs & Outbound Links -->
          <div class="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1 sm:pt-2">
            <UButton
              color="primary"
              variant="solid"
              size="lg"
              icon="i-lucide-mail"
              :to="localePath({ path: '/contact', query: { mode: 'developer' } })"
              class="rounded-full shadow-sm shadow-primary/25"
            >
              {{ t('hero.cta_contact') }}
            </UButton>

            <UButton
              color="neutral"
              variant="outline"
              size="lg"
              icon="i-lucide-arrow-right"
              trailing
              :to="localePath('/projects')"
              class="rounded-full bg-default/80 backdrop-blur-sm"
            >
              {{ t('hero.cta_projects') }}
            </UButton>
            <UButton
              color="neutral"
              variant="ghost"
              size="md"
              icon="i-lucide-building-2"
              class="hidden sm:inline-flex rounded-full font-mono text-xs cursor-pointer"
              @click="switchToCompany"
            >
              {{ t('mode.flip_to_company') }}
            </UButton>
          </div>

          <!-- Social Icon Strip -->
          <div class="flex items-center gap-1.5 pt-1">
            <UButton
              color="neutral"
              variant="ghost"
              size="sm"
              icon="i-simple-icons-github"
              to="https://github.com/jugurta"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            />
            <UButton
              color="neutral"
              variant="ghost"
              size="sm"
              icon="i-simple-icons-linkedin"
              to="https://www.linkedin.com/in/jugurtha-aitoufella/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            />
            <span class="h-4 w-px bg-default mx-1" />
            <UButton
              color="neutral"
              variant="outline"
              size="xs"
              icon="i-lucide-file-text"
              :to="localePath('/cv')"
              class="font-mono"
            >
              {{ t('nav.cv') }}
            </UButton>
            <UButton
              color="neutral"
              variant="ghost"
              size="sm"
              icon="i-simple-icons-medium"
              to="https://medium.com/@jugurtha.aitoufella"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Medium"
            />
            <span class="text-xs font-mono text-muted ml-2">
              @jugurta · Lille, FR
            </span>
          </div>
        </div>

        <!-- Right Column: Bento Showcase -->
        <div class="lg:col-span-5 space-y-4">
          <!-- Main Avatar Bento Card with Superposed Skills Polygon -->
          <div class="bento-card p-4 shadow-xl">
            <SkillsRadarPolygon
              avatar-src="/images/avatar.webp"
              avatar-alt="Jugurtha AIT OUFELLA"
            />

            <div class="pt-3 px-1 flex items-center justify-between text-xs text-muted font-mono">
              <span class="font-semibold text-highlighted">MYSTIOS</span>
              <span class="flex items-center gap-1 text-primary">
                <UIcon name="i-lucide-map-pin" class="w-3.5 h-3.5" />
                Lille, France
              </span>
            </div>
          </div>

          <!-- Bento Stats Row -->
          <div class="grid grid-cols-3 gap-3">
            <div class="bento-card p-3.5 text-center">
              <p class="text-xl sm:text-2xl font-extrabold text-highlighted">{{ profile.yearsOfExperience }}+</p>
              <p class="text-[11px] text-muted mt-0.5 leading-tight">{{ t('hero.experience_stat') }}</p>
            </div>
            <div class="bento-card p-3.5 text-center">
              <p class="text-xl sm:text-2xl font-extrabold text-highlighted">100%</p>
              <p class="text-[11px] text-muted mt-0.5 leading-tight">{{ t('hero.projects_stat') }}</p>
            </div>
            <div class="bento-card p-3.5 text-center">
              <p class="text-xl sm:text-2xl font-extrabold text-highlighted">{{ certifications.length }}</p>
              <p class="text-[11px] text-muted mt-0.5 leading-tight">{{ t('hero.certifications_stat') }}</p>
            </div>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>
