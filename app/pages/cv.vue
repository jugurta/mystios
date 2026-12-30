<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { profile, experiences, skills, certifications } = usePortfolio()

function printCv() {
  window.print()
}

useSeoMeta({
  title: () => t('cv.title'),
  description: () => t('cv.subtitle'),
  ogTitle: () => `Jugurtha AIT OUFELLA · ${t('cv.title')}`,
  ogDescription: () => t('cv.subtitle'),
  ogImage: 'https://mystios.vercel.app/images/avatar.png',
  twitterCard: 'summary_large_image',
  twitterTitle: () => `Jugurtha AIT OUFELLA · ${t('cv.title')}`,
  twitterDescription: () => t('cv.subtitle'),
  twitterImage: 'https://mystios.vercel.app/images/avatar.png'
})
</script>

<template>
  <section class="py-10 sm:py-14 bg-default min-h-screen print:py-0 print:bg-white">
    <UContainer class="max-w-4xl print:max-w-none print:px-0">
      <!-- Action Bar (hidden on print) -->
      <div class="flex flex-wrap items-center justify-between gap-3 mb-6 print:hidden">
        <UButton
          color="neutral"
          variant="ghost"
          size="sm"
          icon="i-lucide-arrow-left"
          :to="localePath('/')"
          class="cursor-pointer"
        >
          {{ t('cv.back_home') }}
        </UButton>

        <UButton
          color="primary"
          variant="solid"
          size="sm"
          icon="i-lucide-printer"
          class="cursor-pointer"
          @click="printCv"
        >
          {{ t('cv.print_pdf') }}
        </UButton>
      </div>

      <!-- Printable CV Sheet -->
      <article class="cv-sheet rounded-2xl border border-default bg-default p-6 sm:p-10 shadow-xs space-y-8 print:rounded-none print:border-0 print:p-0 print:shadow-none print:space-y-6">
        <!-- Header -->
        <header class="border-b border-default pb-6 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 print:pb-4">
          <div class="space-y-1.5">
            <h1 class="text-3xl font-extrabold tracking-tight text-highlighted print:text-2xl print:text-black">
              {{ profile.name }}
            </h1>
            <p class="text-base font-semibold text-primary print:text-neutral-800">
              {{ t('hero.title') }}
            </p>
            <p class="text-xs font-mono text-muted print:text-neutral-600">
              {{ profile.location }} · {{ profile.company }}
            </p>
          </div>

          <div class="flex flex-col sm:items-end gap-1 text-xs font-mono text-muted print:text-neutral-700">
            <a :href="`mailto:${profile.email}`" class="hover:text-primary transition-colors">
              {{ profile.email }}
            </a>
            <a :href="profile.socials.linkedin" target="_blank" rel="noopener noreferrer" class="hover:text-primary transition-colors">
              linkedin.com/in/jugurtha-aitoufella
            </a>
            <a :href="profile.socials.github" target="_blank" rel="noopener noreferrer" class="hover:text-primary transition-colors">
              github.com/jugurta
            </a>
          </div>
        </header>

        <!-- Summary -->
        <section class="space-y-2">
          <h2 class="text-xs font-mono font-bold uppercase tracking-widest text-primary print:text-black">
            {{ t('cv.summary_title') }}
          </h2>
          <p class="text-sm text-default leading-relaxed print:text-neutral-800 print:text-xs">
            {{ t('hero.subtitle') }}
          </p>
        </section>

        <!-- Experience -->
        <section class="space-y-5 print:space-y-3">
          <h2 class="text-xs font-mono font-bold uppercase tracking-widest text-primary border-b border-default pb-1.5 print:text-black">
            {{ t('cv.experience_title') }}
          </h2>

          <div
            v-for="exp in experiences"
            :key="exp.id"
            class="cv-block space-y-2 pb-4 border-b border-default/60 last:border-b-0 last:pb-0 print:pb-3"
          >
            <div class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <div>
                <h3 class="text-base font-bold text-highlighted print:text-sm print:text-black">
                  {{ t(exp.roleKey) }}
                </h3>
                <p class="text-xs font-medium text-primary print:text-neutral-700">
                  {{ exp.company }} · {{ exp.location }}
                </p>
              </div>
              <div class="flex items-center gap-2 text-xs font-mono text-muted shrink-0 print:text-neutral-600">
                <span>{{ exp.period }}</span>
                <span v-if="exp.current" class="px-1.5 py-0.5 rounded bg-primary/10 text-primary font-semibold print:hidden">
                  {{ t('cv.current') }}
                </span>
              </div>
            </div>

            <p class="text-xs sm:text-sm text-muted leading-relaxed print:text-xs print:text-neutral-800">
              {{ t(exp.descriptionKey) }}
            </p>

            <ul class="list-disc list-inside space-y-1 text-xs text-default print:text-neutral-800">
              <li v-for="achKey in exp.achievementsKeys" :key="achKey">
                {{ t(achKey) }}
              </li>
            </ul>

            <p class="text-[11px] font-mono text-muted pt-0.5 print:text-neutral-600">
              {{ exp.technologies.join(' · ') }}
            </p>
          </div>
        </section>

        <!-- Skills -->
        <section class="cv-block space-y-3">
          <h2 class="text-xs font-mono font-bold uppercase tracking-widest text-primary border-b border-default pb-1.5 print:text-black">
            {{ t('cv.skills_title') }}
          </h2>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 print:grid-cols-2 print:gap-2">
            <div v-for="group in skills" :key="group.id" class="space-y-1">
              <h3 class="text-xs font-bold text-highlighted print:text-black">
                {{ t(group.titleKey) }}
              </h3>
              <p class="text-xs text-muted leading-relaxed print:text-neutral-700 print:text-[11px]">
                {{ group.skills.map(s => s.name).join(', ') }}
              </p>
            </div>
          </div>
        </section>

        <!-- Certifications & Education -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 print:grid-cols-2 print:gap-4">
          <section class="cv-block space-y-2.5">
            <h2 class="text-xs font-mono font-bold uppercase tracking-widest text-primary border-b border-default pb-1.5 print:text-black">
              {{ t('cv.certifications_title') }}
            </h2>
            <ul class="space-y-1.5 text-xs text-default print:text-neutral-800 print:text-[11px]">
              <li v-for="cert in certifications" :key="cert.id" class="flex justify-between gap-2">
                <span class="font-medium">{{ cert.title }}</span>
                <span class="text-muted shrink-0 print:text-neutral-600">{{ cert.issuer }}</span>
              </li>
            </ul>
          </section>

          <section class="cv-block space-y-2.5">
            <h2 class="text-xs font-mono font-bold uppercase tracking-widest text-primary border-b border-default pb-1.5 print:text-black">
              {{ t('cv.education_title') }}
            </h2>
            <div class="space-y-1 text-xs">
              <p class="font-bold text-highlighted print:text-black">
                {{ t('about.education_degree') }}
              </p>
              <p class="text-muted print:text-neutral-700">
                {{ t('about.education_school') }}
              </p>
              <p class="text-muted print:text-neutral-600">
                {{ t('about.education_thesis') }}
              </p>
            </div>
          </section>
        </div>
      </article>
    </UContainer>
  </section>
</template>
