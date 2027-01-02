<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import ServiceVisual from '~/components/home/services/ServiceVisual.vue'
import { companyServicesData, type ServiceId } from '~/data/company'

const { t } = useI18n()
const localePath = useLocalePath()
const { selectOnlyService } = useServiceInquiry()
const { setMode } = useSiteMode()

setMode('company')

function requestService(id: ServiceId) {
  selectOnlyService(id)
  setMode('company')
  navigateTo(localePath({ path: '/company', hash: '#contact' }))
}

useSeoMeta({
  title: () => `MYSTIOS · ${t('nav.services')}`,
  description: () => t('company.services.page_subtitle'),
  ogTitle: () => `MYSTIOS · ${t('company.services.page_title')}`,
  ogDescription: () => t('company.services.page_subtitle'),
  ogImage: 'https://mystios.vercel.app/images/avatar.png',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <div class="py-16 sm:py-24">
    <UContainer class="space-y-12">
      <div>
        <div class="flex flex-wrap items-center gap-2 mb-6">
          <UButton
            color="neutral"
            variant="ghost"
            size="sm"
            icon="i-lucide-arrow-left"
            :to="localePath('/')"
            class="rounded-full"
          >
            {{ t('nav.company') }}
          </UButton>
          <span class="text-muted text-xs">·</span>
          <UButton
            color="neutral"
            variant="ghost"
            size="sm"
            icon="i-lucide-code-2"
            :to="localePath('/developer')"
            class="rounded-full"
            @click="setMode('developer')"
          >
            {{ t('mode.developer') }}
          </UButton>
        </div>

        <SectionHeading
          :badge="t('company.services.page_badge')"
          :title="t('company.services.page_title')"
          :subtitle="t('company.services.page_subtitle')"
          class="mb-0!"
        />
      </div>

      <!-- Quick Service Jump Pills -->
      <div class="flex flex-wrap gap-2">
        <a
          v-for="service in companyServicesData"
          :key="service.id"
          :href="`#service-${service.id}`"
          class="inline-flex items-center gap-1.5 rounded-full border border-default bg-default/80 px-3.5 py-1.5 text-xs font-medium text-muted hover:border-primary/50 hover:text-primary transition-colors"
        >
          <UIcon :name="service.icon" class="w-3.5 h-3.5 text-primary" />
          <span>{{ t(service.titleKey) }}</span>
        </a>
      </div>

      <!-- Detailed 6 Service Panes -->
      <div class="space-y-8">
        <section
          v-for="service in companyServicesData"
          :id="`service-${service.id}`"
          :key="service.id"
          class="project-pane p-5 sm:p-8 scroll-mt-24"
        >
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-5 space-y-4">
              <ServiceVisual
                :service-id="service.id"
                :title="t(service.titleKey)"
              />

              <div class="space-y-2">
                <p class="text-[11px] font-mono uppercase tracking-wider font-semibold text-muted">
                  {{ t('company.services.stack_label') }}
                </p>
                <div class="flex flex-wrap gap-1.5">
                  <UBadge
                    v-for="tech in service.stack"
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

            <div class="lg:col-span-7 space-y-5">
              <div class="flex items-center gap-3">
                <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <UIcon :name="service.icon" class="w-5 h-5" />
                </div>
                <h2 class="text-xl sm:text-2xl font-bold tracking-tight text-highlighted">
                  {{ t(service.titleKey) }}
                </h2>
              </div>

              <p class="text-sm sm:text-base text-muted leading-relaxed">
                {{ t(service.longDescKey) }}
              </p>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div class="rounded-xl border border-default bg-muted/25 p-4 space-y-2.5">
                  <h3 class="text-xs font-mono font-bold uppercase tracking-wider text-highlighted">
                    {{ t('company.services.deliverables_label') }}
                  </h3>
                  <ul class="space-y-2">
                    <li
                      v-for="dKey in service.deliverablesKeys"
                      :key="dKey"
                      class="flex items-start gap-2 text-xs text-default"
                    >
                      <UIcon name="i-lucide-check-circle-2" class="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{{ t(dKey) }}</span>
                    </li>
                  </ul>
                </div>

                <div class="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-2.5">
                  <h3 class="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                    {{ t('company.services.use_cases_label') }}
                  </h3>
                  <ul class="space-y-2">
                    <li
                      v-for="uKey in service.useCasesKeys"
                      :key="uKey"
                      class="flex items-start gap-2 text-xs text-default"
                    >
                      <UIcon name="i-lucide-arrow-right" class="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <span>{{ t(uKey) }}</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div class="pt-2">
                <UButton
                  color="primary"
                  variant="solid"
                  size="md"
                  trailing-icon="i-lucide-arrow-right"
                  class="rounded-full cursor-pointer shadow-xs shadow-primary/25"
                  @click="requestService(service.id)"
                >
                  {{ t('services.inquire_this') }}
                </UButton>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- Bottom Scoping CTA Banner -->
      <div class="bento-card p-6 sm:p-8 bg-muted/25 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div class="space-y-2 max-w-2xl">
          <h2 class="text-xl font-bold text-highlighted">
            {{ t('company.services.cta_banner_title') }}
          </h2>
          <p class="text-sm text-muted leading-relaxed">
            {{ t('company.services.cta_banner_desc') }}
          </p>
        </div>

        <UButton
          color="primary"
          variant="solid"
          size="lg"
          icon="i-lucide-mail"
          :to="localePath({ path: '/company', hash: '#contact' })"
          class="rounded-full shrink-0 self-start md:self-center"
        >
          {{ t('company.services.cta_banner_btn') }}
        </UButton>
      </div>
    </UContainer>
  </div>
</template>
