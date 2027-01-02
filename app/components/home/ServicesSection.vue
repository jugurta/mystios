<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import ServiceVisual from '~/components/home/services/ServiceVisual.vue'
import { companyServicesData, type ServiceId } from '~/data/company'

const { t } = useI18n()
const localePath = useLocalePath()
const { selectOnlyService } = useServiceInquiry()
const { isCompany, setMode } = useSiteMode()

function handleRequestService(serviceId: ServiceId) {
  selectOnlyService(serviceId)
  if (!isCompany.value) {
    setMode('company')
  }
  nextTick(() => {
    const el = document.getElementById('contact')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigateTo(localePath({ path: '/company', hash: '#contact' }))
    }
  })
}
</script>

<template>
  <section id="services" class="py-20 border-b border-default bg-default scroll-mt-16">
    <UContainer>
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
        <SectionHeading
          :badge="t('services.badge')"
          :title="t('services.title')"
          :subtitle="t('services.subtitle')"
          class="mb-0!"
        />

        <UButton
          color="neutral"
          variant="outline"
          size="sm"
          trailing-icon="i-lucide-arrow-right"
          :to="localePath('/services')"
          class="project-pane-btn ring-0 shrink-0 self-start sm:self-end"
        >
          {{ t('services.view_all') }}
        </UButton>
      </div>

      <ul class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        <li
          v-for="service in companyServicesData"
          :key="service.id"
          class="flex"
        >
          <article class="project-pane group flex h-full w-full flex-col p-2.5">
            <ServiceVisual
              :service-id="service.id"
              :title="t(service.titleKey)"
            />

            <div class="flex flex-1 flex-col p-4 sm:p-5">
              <div class="flex items-center gap-2">
                <div class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <UIcon :name="service.icon" class="w-4 h-4" />
                </div>
                <h3 class="text-base sm:text-lg font-bold tracking-tight text-highlighted group-hover:text-primary transition-colors">
                  {{ t(service.titleKey) }}
                </h3>
              </div>

              <p class="mt-2.5 text-sm text-muted leading-relaxed">
                {{ t(service.shortDescKey) }}
              </p>

              <div class="mt-4 flex flex-wrap gap-1.5">
                <UBadge
                  v-for="tag in service.tags"
                  :key="tag"
                  color="neutral"
                  variant="subtle"
                  size="sm"
                  class="font-mono text-[10px]"
                >
                  {{ tag }}
                </UBadge>
              </div>

              <div class="mt-auto pt-4 border-t border-default/60 flex items-center justify-between gap-2">
                <button
                  type="button"
                  class="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline cursor-pointer"
                  @click="handleRequestService(service.id)"
                >
                  <span>{{ t('services.inquire_this') }}</span>
                  <UIcon name="i-lucide-arrow-right" class="w-3.5 h-3.5" />
                </button>

                <NuxtLink
                  :to="localePath({ path: '/services', hash: `#service-${service.id}` })"
                  class="text-[11px] font-mono text-muted hover:text-highlighted transition-colors"
                >
                  {{ t('services.specs') }} →
                </NuxtLink>
              </div>
            </div>
          </article>
        </li>
      </ul>
    </UContainer>
  </section>
</template>
