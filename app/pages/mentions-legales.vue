<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import { profileData } from '~/data/profile'

const { t } = useI18n()
const localePath = useLocalePath()

const pappersUrl = 'https://www.pappers.fr/entreprise/mystios-999336241'

const publisherDetails = computed(() => [
  { label: t('legal.publisher.company_label'), value: profileData.company },
  { label: t('legal.publisher.legal_form_label'), value: t('legal.publisher.legal_form_value') },
  { label: t('legal.publisher.address_label'), value: '14 Rue de Bausset, 75015 Paris, France' },
  { label: t('legal.publisher.siren_label'), value: '999 336 241' },
  { label: t('legal.publisher.siret_label'), value: '999 336 241 00016' },
  { label: t('legal.publisher.rcs_label'), value: 'Paris' },
  { label: t('legal.publisher.ape_label'), value: t('legal.publisher.ape_value') },
  { label: t('legal.publisher.vat_label'), value: 'FR53 999 336 241' },
  { label: t('legal.publisher.director_label'), value: t('legal.publisher.director_value') }
])

const hostingDetails = computed(() => [
  { label: t('legal.hosting.provider_label'), value: 'Vercel Inc.' },
  { label: t('legal.hosting.address_label'), value: '440 N Barranca Ave #4133, Covina, CA 91723, USA' }
])

useSeoMeta({
  title: () => t('legal.title'),
  description: () => t('legal.subtitle'),
  ogTitle: () => `${profileData.name} · ${t('legal.title')}`,
  ogDescription: () => t('legal.subtitle'),
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <div class="py-16 sm:py-24">
    <UContainer class="max-w-4xl">
      <div class="mb-8">
        <UButton
          color="neutral"
          variant="ghost"
          size="sm"
          icon="i-lucide-arrow-left"
          :to="localePath('/')"
          class="cursor-pointer rounded-full"
        >
          {{ t('nav.home') }}
        </UButton>
      </div>

      <SectionHeading
        :badge="t('legal.badge')"
        :title="t('legal.title')"
        :subtitle="t('legal.subtitle')"
      />

      <p class="text-xs font-mono text-muted mb-8">
        {{ t('legal.last_updated') }}
      </p>

      <div class="space-y-6">
        <!-- Publisher -->
        <section class="project-pane p-6 sm:p-8">
          <div class="flex items-center gap-2.5 mb-5">
            <UIcon name="i-lucide-building-2" class="w-5 h-5 text-primary" />
            <h2 class="text-xl font-bold tracking-tight text-highlighted">
              {{ t('legal.publisher.title') }}
            </h2>
          </div>

          <dl class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
            <div v-for="item in publisherDetails" :key="item.label">
              <dt class="text-xs font-mono text-muted uppercase tracking-wider">
                {{ item.label }}
              </dt>
              <dd class="mt-1 font-medium text-highlighted">
                {{ item.value }}
              </dd>
            </div>

            <div>
              <dt class="text-xs font-mono text-muted uppercase tracking-wider">
                {{ t('legal.publisher.email_label') }}
              </dt>
              <dd class="mt-1 font-medium text-highlighted">
                <a
                  :href="`mailto:${profileData.email}`"
                  class="text-primary hover:underline"
                >
                  {{ profileData.email }}
                </a>
              </dd>
            </div>
          </dl>

          <div class="mt-6 pt-5 border-t border-default/60">
            <UButton
              color="neutral"
              variant="outline"
              size="sm"
              trailing-icon="i-lucide-arrow-up-right"
              :to="pappersUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="project-pane-btn ring-0"
            >
              {{ t('legal.publisher.pappers_link') }}
            </UButton>
          </div>
        </section>

        <!-- Hosting -->
        <section class="project-pane p-6 sm:p-8">
          <div class="flex items-center gap-2.5 mb-5">
            <UIcon name="i-lucide-server" class="w-5 h-5 text-primary" />
            <h2 class="text-xl font-bold tracking-tight text-highlighted">
              {{ t('legal.hosting.title') }}
            </h2>
          </div>

          <dl class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
            <div v-for="item in hostingDetails" :key="item.label">
              <dt class="text-xs font-mono text-muted uppercase tracking-wider">
                {{ item.label }}
              </dt>
              <dd class="mt-1 font-medium text-highlighted">
                {{ item.value }}
              </dd>
            </div>

            <div>
              <dt class="text-xs font-mono text-muted uppercase tracking-wider">
                {{ t('legal.hosting.website_label') }}
              </dt>
              <dd class="mt-1 font-medium text-highlighted">
                <a
                  href="https://vercel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-primary hover:underline inline-flex items-center gap-1"
                >
                  vercel.com
                  <UIcon name="i-lucide-arrow-up-right" class="w-3.5 h-3.5" />
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <!-- Intellectual Property -->
        <section class="project-pane p-6 sm:p-8">
          <div class="flex items-center gap-2.5 mb-3">
            <UIcon name="i-lucide-copyright" class="w-5 h-5 text-primary" />
            <h2 class="text-xl font-bold tracking-tight text-highlighted">
              {{ t('legal.intellectual_property.title') }}
            </h2>
          </div>
          <p class="text-sm text-muted leading-relaxed">
            {{ t('legal.intellectual_property.body') }}
          </p>
        </section>

        <!-- Privacy & Cookies -->
        <section class="project-pane p-6 sm:p-8">
          <div class="flex items-center gap-2.5 mb-3">
            <UIcon name="i-lucide-shield-check" class="w-5 h-5 text-primary" />
            <h2 class="text-xl font-bold tracking-tight text-highlighted">
              {{ t('legal.privacy.title') }}
            </h2>
          </div>
          <p class="text-sm text-muted leading-relaxed">
            {{ t('legal.privacy.body') }}
          </p>
        </section>

        <!-- Liability -->
        <section class="project-pane p-6 sm:p-8">
          <div class="flex items-center gap-2.5 mb-3">
            <UIcon name="i-lucide-scale" class="w-5 h-5 text-primary" />
            <h2 class="text-xl font-bold tracking-tight text-highlighted">
              {{ t('legal.liability.title') }}
            </h2>
          </div>
          <p class="text-sm text-muted leading-relaxed">
            {{ t('legal.liability.body') }}
          </p>
        </section>
      </div>
    </UContainer>
  </div>
</template>
