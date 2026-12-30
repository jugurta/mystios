<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { profile, certifications } = usePortfolio()
</script>

<template>
  <section class="relative py-16 sm:py-24 lg:py-28 overflow-hidden border-b border-default bg-default">
    <!-- Subtle Dot Grid & Ambient Glows -->
    <div class="bg-dot-grid absolute inset-0 text-muted/40 pointer-events-none [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_60%,transparent_100%)]" />
    <div class="absolute -top-24 left-1/4 w-[480px] h-[360px] bg-primary/12 rounded-full blur-3xl pointer-events-none" />
    <div class="absolute bottom-0 right-1/4 w-[380px] h-[280px] bg-primary/8 rounded-full blur-3xl pointer-events-none" />

    <UContainer class="relative">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <!-- Left Column: Copy & Actions -->
        <div class="lg:col-span-7 space-y-6 text-left">
          <!-- Availability Badge -->
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-default bg-default/80 backdrop-blur-md shadow-xs">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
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
          <div class="space-y-3">
            <p class="text-sm sm:text-base font-mono text-primary font-semibold">
              {{ t('hero.greeting') }} {{ t('hero.im') }}
            </p>
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-highlighted leading-[1.08]">
              {{ profile.name }}
            </h1>
            <p class="text-lg sm:text-xl font-medium text-muted">
              {{ t('hero.title') }}
            </p>
          </div>

          <!-- Bio / Pitch -->
          <p class="text-sm sm:text-base text-muted leading-relaxed max-w-xl">
            {{ t('hero.subtitle') }}
          </p>

          <!-- CTAs & Outbound Links -->
          <div class="flex flex-wrap items-center gap-3 pt-2">
            <UButton
              color="primary"
              variant="solid"
              size="lg"
              icon="i-lucide-mail"
              :to="localePath({ path: '/', hash: '#contact' })"
              class="shadow-sm shadow-primary/25"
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
              class="bg-default/80 backdrop-blur-sm"
            >
              {{ t('hero.cta_projects') }}
            </UButton>

            <UButton
              color="primary"
              variant="soft"
              size="lg"
              icon="i-lucide-sparkles"
              :to="localePath('/ai')"
            >
              {{ t('nav.ai_mode') }}
            </UButton>

            <UButton
              color="primary"
              variant="soft"
              size="lg"
              icon="i-lucide-gamepad-2"
              :to="localePath('/game')"
            >
              {{ t('game.mode_game') }}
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
          <!-- Main Avatar Bento Card -->
          <div class="bento-card p-4 shadow-xl">
            <div class="relative overflow-hidden rounded-xl bg-gradient-to-tr from-muted to-muted/30 aspect-[4/3.6] flex items-center justify-center p-6">
              <div class="absolute inset-0 bg-radial from-primary/12 via-transparent to-transparent pointer-events-none" />
              <img
                src="/images/avatar.png"
                alt="Jugurtha AIT OUFELLA"
                class="relative w-full h-full object-contain filter drop-shadow-md transition-transform duration-300 hover:scale-105"
                loading="eager"
                fetchpriority="high"
                decoding="async"
              />

              <!-- Floating Architecture Badge -->
              <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 p-2.5 rounded-xl bg-default/90 backdrop-blur-md border border-default text-[11px] font-mono shadow-sm">
                <span class="flex items-center gap-1.5 font-semibold text-highlighted truncate">
                  <UIcon name="i-lucide-check-circle-2" class="w-3.5 h-3.5 text-primary shrink-0" />
                  Java 17/21/25 · Spring Boot
                </span>
                <UBadge color="primary" variant="subtle" size="xs" class="shrink-0">
                  GCP &amp; Terraform
                </UBadge>
              </div>
            </div>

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

          <!-- Mini Interactive Game Spotlight Card -->
          <NuxtLink
            :to="localePath('/game')"
            class="bento-card group flex items-center justify-between gap-4 p-4 border-primary/25 bg-primary/5 hover:bg-primary/10"
          >
            <div class="flex items-center gap-3 min-w-0">
              <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                <UIcon name="i-lucide-gamepad-2" class="w-5 h-5" />
              </div>
              <div class="min-w-0">
                <p class="text-xs font-bold text-highlighted truncate">
                  {{ t('nav.game_experience') }}
                </p>
                <p class="text-[11px] text-muted truncate">
                  {{ t('game.mode_game') }}
                </p>
              </div>
            </div>
            <UIcon name="i-lucide-arrow-right" class="w-4 h-4 text-primary shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
          </NuxtLink>
        </div>
      </div>
    </UContainer>
  </section>
</template>
