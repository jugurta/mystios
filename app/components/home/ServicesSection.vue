<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import ServiceVisual from '~/components/home/services/ServiceVisual.vue'
import { companyServicesData, type ServiceId } from '~/data/company'

const { t } = useI18n()
const localePath = useLocalePath()
const { selectOnlyService } = useServiceInquiry()
const { setMode } = useSiteMode()

const servicesRef = computed(() => companyServicesData)

const {
  carouselRef,
  activeIndex,
  canScrollPrev,
  canScrollNext,
  updateCarouselState,
  scrollToSlide,
  scrollPrev,
  scrollNext
} = useHorizontalCarousel(servicesRef)

function handleRequestService(serviceId: ServiceId) {
  selectOnlyService(serviceId)
  setMode('company')
  navigateTo(localePath('/contact'))
}
</script>

<template>
  <section id="services" class="section-auto py-12 sm:py-20 border-b border-default bg-default scroll-mt-16">
    <UContainer>
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-10">
        <SectionHeading
          :badge="t('services.badge')"
          :title="t('services.title')"
          :subtitle="t('services.subtitle')"
          class="mb-0!"
        />

        <div class="flex items-center justify-between sm:justify-end gap-2 shrink-0">
          <UButton
            color="neutral"
            variant="outline"
            size="sm"
            trailing-icon="i-lucide-arrow-right"
            :to="localePath('/services')"
            class="project-pane-btn ring-0"
          >
            {{ t('services.view_all') }}
          </UButton>

          <div class="flex items-center gap-1.5 md:hidden">
            <UButton
              color="neutral"
              variant="outline"
              size="xs"
              icon="i-lucide-chevron-left"
              :disabled="!canScrollPrev"
              :aria-label="t('services.prev_slide')"
              class="project-pane-btn ring-0 h-8 w-8 justify-center cursor-pointer disabled:opacity-40"
              @click="scrollPrev"
            />
            <UButton
              color="neutral"
              variant="outline"
              size="xs"
              icon="i-lucide-chevron-right"
              :disabled="!canScrollNext"
              :aria-label="t('services.next_slide')"
              class="project-pane-btn ring-0 h-8 w-8 justify-center cursor-pointer disabled:opacity-40"
              @click="scrollNext"
            />
          </div>
        </div>
      </div>

      <!-- Mobile Horizontal Snap Carousel / Desktop Responsive Grid -->
      <ul
        ref="carouselRef"
        class="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0"
        @scroll.passive="updateCarouselState"
      >
        <li
          v-for="service in companyServicesData"
          :key="service.id"
          class="w-[86%] sm:w-[70%] md:w-auto shrink-0 snap-start flex"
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

              <p class="mt-2 text-xs sm:text-sm text-muted leading-relaxed line-clamp-3 md:line-clamp-none">
                {{ t(service.shortDescKey) }}
              </p>

              <div class="mt-3.5 flex flex-wrap gap-1.5">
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

              <div class="mt-auto pt-3.5 border-t border-default/60 flex items-center justify-between gap-2">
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

      <!-- Mobile Carousel Pagination Dots -->
      <div class="mt-3 flex items-center justify-center gap-0.5 md:hidden" role="tablist">
        <button
          v-for="(service, idx) in companyServicesData"
          :key="service.id"
          type="button"
          role="tab"
          :aria-selected="activeIndex === idx"
          :aria-label="t(service.titleKey)"
          class="inline-flex h-6 min-w-6 items-center justify-center px-1 rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          @click="scrollToSlide(idx)"
        >
          <span
            class="block h-2 rounded-full transition-all duration-300"
            :class="activeIndex === idx ? 'w-6 bg-primary' : 'w-2 bg-muted/60 hover:bg-muted'"
          />
        </button>
      </div>
    </UContainer>
  </section>
</template>
