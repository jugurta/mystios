<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import SectionContainer from '~/components/common/SectionContainer.vue'
import ExperienceCard from '~/components/home/ExperienceCard.vue'

defineProps<{
  embedded?: boolean
}>()

const { t } = useI18n()
const { experiences } = usePortfolio()
const { activeTech, setTechFilter, clearTechFilter, matchesTech } = useTechFilter()

const quickFilters = ['Java', 'Spring Boot', 'WebFlux', 'Kafka', 'PostgreSQL', 'Redis', 'Terraform', 'GCP', 'React']

const filteredExperiences = computed(() =>
  experiences.filter(item => matchesTech(item.technologies))
)

const {
  carouselRef,
  activeIndex,
  canScrollPrev,
  canScrollNext,
  updateCarouselState,
  scrollToSlide,
  scrollPrev,
  scrollNext
} = useHorizontalCarousel(filteredExperiences)
</script>

<template>
  <section
    id="experience"
    :class="embedded ? 'scroll-mt-20' : 'py-14 sm:py-20 border-b border-default bg-muted/20 scroll-mt-16'"
  >
    <SectionContainer :embedded="embedded">
      <div
        v-if="!embedded"
        class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-8"
      >
        <SectionHeading
          :badge="t('exp.badge')"
          :title="t('exp.title')"
          :subtitle="t('exp.subtitle')"
          class="mb-0!"
        />

        <div
          v-if="filteredExperiences.length > 1"
          class="flex items-center gap-2 shrink-0"
        >
          <UButton
            color="neutral"
            variant="outline"
            size="sm"
            icon="i-lucide-chevron-left"
            :disabled="!canScrollPrev"
            :aria-label="t('exp.prev_slide')"
            class="project-pane-btn ring-0 h-10 w-10 justify-center cursor-pointer disabled:opacity-40"
            @click="scrollPrev"
          />
          <UButton
            color="neutral"
            variant="outline"
            size="sm"
            icon="i-lucide-chevron-right"
            :disabled="!canScrollNext"
            :aria-label="t('exp.next_slide')"
            class="project-pane-btn ring-0 h-10 w-10 justify-center cursor-pointer disabled:opacity-40"
            @click="scrollNext"
          />
        </div>
      </div>

      <!-- Shared Career & Projects Tech Filter Bar + Embedded Controls -->
      <div class="flex items-center justify-between gap-3 mb-5">
        <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap min-w-0 flex-1">
          <button
            type="button"
            :class="[
              'shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-mono transition-all border cursor-pointer',
              !activeTech
                ? 'bg-primary text-inverted border-primary shadow-sm'
                : 'bg-default/80 text-muted border-default hover:text-highlighted hover:border-primary/40'
            ]"
            @click="clearTechFilter"
          >
            {{ t('exp.filter_all') }}
          </button>

          <button
            v-for="tech in quickFilters"
            :key="tech"
            type="button"
            :class="[
              'shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-mono transition-all border cursor-pointer',
              activeTech?.toLowerCase() === tech.toLowerCase()
                ? 'bg-primary text-inverted border-primary shadow-sm'
                : 'bg-default/80 text-muted border-default hover:text-highlighted hover:border-primary/40'
            ]"
            @click="setTechFilter(tech)"
          >
            {{ tech }}
          </button>

          <button
            v-if="activeTech"
            type="button"
            class="shrink-0 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-mono text-primary hover:underline cursor-pointer"
            @click="clearTechFilter"
          >
            <UIcon name="i-lucide-x" class="w-3 h-3" />
            {{ t('exp.clear_filter') }} ({{ filteredExperiences.length }})
          </button>
        </div>

        <div
          v-if="embedded && filteredExperiences.length > 1"
          class="hidden sm:flex items-center gap-2 shrink-0"
        >
          <UButton
            color="neutral"
            variant="outline"
            size="sm"
            icon="i-lucide-chevron-left"
            :disabled="!canScrollPrev"
            :aria-label="t('exp.prev_slide')"
            class="project-pane-btn ring-0 h-9 w-9 justify-center cursor-pointer disabled:opacity-40"
            @click="scrollPrev"
          />
          <UButton
            color="neutral"
            variant="outline"
            size="sm"
            icon="i-lucide-chevron-right"
            :disabled="!canScrollNext"
            :aria-label="t('exp.next_slide')"
            class="project-pane-btn ring-0 h-9 w-9 justify-center cursor-pointer disabled:opacity-40"
            @click="scrollNext"
          />
        </div>
      </div>

      <!-- Year-by-Year Timeline Rail -->
      <div
        v-if="filteredExperiences.length > 0"
        class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6"
        role="tablist"
      >
        <button
          v-for="(item, idx) in filteredExperiences"
          :key="item.id"
          type="button"
          role="tab"
          :aria-selected="activeIndex === idx"
          class="flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-mono transition-all duration-200 cursor-pointer"
          :class="activeIndex === idx
            ? 'border-primary bg-primary/10 text-primary font-semibold shadow-xs'
            : 'border-default bg-default/75 text-muted hover:text-highlighted hover:border-primary/40'"
          @click="scrollToSlide(idx)"
        >
          <img
            v-if="item.logo"
            :src="item.logo"
            :alt="item.company"
            width="20"
            height="20"
            class="h-5 w-5 rounded-full bg-white object-contain p-0.5 border border-default/50"
          />
          <span>{{ item.yearLabel }}</span>
        </button>
      </div>

      <!-- Year-by-Year Carousel -->
      <ul
        v-if="filteredExperiences.length > 0"
        ref="carouselRef"
        class="relative flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2"
        @scroll.passive="updateCarouselState"
      >
        <li
          v-for="item in filteredExperiences"
          :key="item.id"
          class="w-full lg:w-[calc(50%-0.75rem)] shrink-0 snap-start flex"
        >
          <ExperienceCard
            :item="item"
            :active-tech="activeTech"
            @select-tech="setTechFilter"
          />
        </li>
      </ul>

      <p
        v-else
        class="text-sm text-muted text-center py-10 font-mono"
      >
        {{ t('exp.no_matches') }}
      </p>

      <!-- Pagination Dots -->
      <div
        v-if="filteredExperiences.length > 1"
        class="mt-5 flex items-center justify-center gap-0.5"
      >
        <button
          v-for="(item, idx) in filteredExperiences"
          :key="item.id"
          type="button"
          :aria-label="`${item.yearLabel} — ${item.company}`"
          class="inline-flex h-6 min-w-6 items-center justify-center px-1 rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          @click="scrollToSlide(idx)"
        >
          <span
            class="block h-2 rounded-full transition-all duration-300"
            :class="activeIndex === idx ? 'w-6 bg-primary' : 'w-2 bg-muted/60 hover:bg-muted'"
          />
        </button>
      </div>
    </SectionContainer>
  </section>
</template>
