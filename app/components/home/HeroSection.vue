<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { profile, certifications } = usePortfolio()
</script>

<template>
  <section class="relative py-16 sm:py-24 lg:py-32 overflow-hidden border-b border-default bg-gradient-to-b from-muted/30 to-default">
    <!-- Subtle Background Glow -->
    <div class="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] bg-primary/10 rounded-full blur-3xl pointer-events-none -z-10" />

    <UContainer>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <!-- Left Column: Copy & Actions -->
        <div class="lg:col-span-7 space-y-6 text-left">
          <!-- Availability Badge -->
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-default bg-default/80 shadow-xs">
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
          <div class="space-y-2">
            <p class="text-sm sm:text-base font-mono text-primary font-semibold">
              {{ t('hero.greeting') }} {{ t('hero.im') }}
            </p>
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-highlighted">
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
            >
              {{ t('hero.cta_projects') }}
            </UButton>

            <div class="flex items-center gap-1.5 pl-2">
              <UButton
                color="neutral"
                variant="ghost"
                size="md"
                icon="i-simple-icons-github"
                to="https://github.com/jugurta"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              />
              <UButton
                color="neutral"
                variant="ghost"
                size="md"
                icon="i-simple-icons-linkedin"
                to="https://www.linkedin.com/in/jugurtha-aitoufella/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              />
              <UButton
                color="neutral"
                variant="ghost"
                size="md"
                icon="i-simple-icons-medium"
                to="https://medium.com/@jugurtha.aitoufella"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Medium"
              />
            </div>
          </div>

          <!-- Quick Proof Metrics -->
          <div class="grid grid-cols-3 gap-4 pt-8 border-t border-default max-w-lg">
            <div>
              <p class="text-2xl sm:text-3xl font-extrabold text-highlighted">{{ profile.yearsOfExperience }}+</p>
              <p class="text-xs text-muted">{{ t('hero.experience_stat') }}</p>
            </div>
            <div>
              <p class="text-2xl sm:text-3xl font-extrabold text-highlighted">100%</p>
              <p class="text-xs text-muted">{{ t('hero.projects_stat') }}</p>
            </div>
            <div>
              <p class="text-2xl sm:text-3xl font-extrabold text-highlighted">{{ certifications.length }}</p>
              <p class="text-xs text-muted">{{ t('hero.certifications_stat') }}</p>
            </div>
          </div>
        </div>

        <!-- Right Column: Avatar & Interactive Visual Card -->
        <div class="lg:col-span-5 flex justify-center lg:justify-end">
          <div class="relative w-full max-w-sm">
            <!-- Decorative Border Frame -->
            <div class="relative rounded-2xl border border-default bg-default p-4 shadow-xl">
              <div class="relative overflow-hidden rounded-xl bg-gradient-to-tr from-muted to-muted/30 aspect-square flex items-center justify-center p-6">
                <img
                  src="/images/avatar.png"
                  alt="Jugurtha AIT OUFELLA"
                  class="w-full h-full object-contain filter drop-shadow-md transition-transform duration-300 hover:scale-105"
                  loading="eager"
                />

                <!-- Floating Architecture Badges -->
                <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 p-2 rounded-lg bg-default/90 backdrop-blur-xs border border-default text-[11px] font-mono shadow-sm">
                  <span class="flex items-center gap-1.5 font-semibold text-highlighted">
                    <UIcon name="i-lucide-check-circle-2" class="w-3.5 h-3.5 text-primary" />
                    Java 17/21/25 · Spring Boot
                  </span>
                  <UBadge color="primary" variant="subtle" size="xs">
                    GCP & Terraform
                  </UBadge>
                </div>
              </div>

              <!-- Card Bottom Info -->
              <div class="pt-4 px-2 flex items-center justify-between text-xs text-muted font-mono">
                <span>MYSTIOS</span>
                <span class="flex items-center gap-1 text-primary">
                  <UIcon name="i-lucide-map-pin" class="w-3.5 h-3.5" />
                  Lille, France
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>
