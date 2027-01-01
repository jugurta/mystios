<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'

const { t } = useI18n()
const { experiences } = usePortfolio()
const { activeTech, setTechFilter, clearTechFilter, matchesTech } = useTechFilter()

const quickFilters = ['Java', 'Spring Boot', 'WebFlux', 'Kafka', 'PostgreSQL', 'Redis', 'Terraform', 'GCP', 'React']

const filteredExperiences = computed(() =>
  experiences.filter(item => matchesTech(item.technologies))
)

const carouselRef = ref<HTMLElement | null>(null)
const activeIndex = ref(0)
const canScrollPrev = ref(false)
const canScrollNext = ref(true)

function updateCarouselState() {
  const el = carouselRef.value
  if (!el) return
  canScrollPrev.value = el.scrollLeft > 4
  canScrollNext.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 4

  const firstSlide = el.querySelector('li')
  if (firstSlide) {
    const slideWidth = firstSlide.getBoundingClientRect().width + 24
    if (slideWidth > 0) {
      activeIndex.value = Math.min(
        Math.max(0, filteredExperiences.value.length - 1),
        Math.max(0, Math.round(el.scrollLeft / slideWidth))
      )
    }
  }
}

function scrollToSlide(index: number) {
  const el = carouselRef.value
  if (!el) return
  const slides = el.querySelectorAll('li')
  const target = slides[index]
  if (target) {
    el.scrollTo({ left: target.offsetLeft, behavior: 'smooth' })
  }
  activeIndex.value = index
}

function scrollPrev() {
  scrollToSlide(Math.max(0, activeIndex.value - 1))
}

function scrollNext() {
  scrollToSlide(Math.min(filteredExperiences.value.length - 1, activeIndex.value + 1))
}

watch(filteredExperiences, () => {
  nextTick(() => {
    if (carouselRef.value) carouselRef.value.scrollLeft = 0
    activeIndex.value = 0
    updateCarouselState()
  })
})

onMounted(() => {
  updateCarouselState()
  window.addEventListener('resize', updateCarouselState)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateCarouselState)
})
</script>

<template>
  <section id="experience" class="py-20 border-b border-default bg-muted/20 scroll-mt-16">
    <UContainer>
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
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

      <!-- Shared Career & Projects Tech Filter Bar -->
      <div class="flex flex-wrap items-center gap-2 mb-6">
        <button
          type="button"
          :class="[
            'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-mono transition-all border cursor-pointer',
            !activeTech
              ? 'bg-primary text-white border-primary shadow-sm'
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
            'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-mono transition-all border cursor-pointer',
            activeTech?.toLowerCase() === tech.toLowerCase()
              ? 'bg-primary text-white border-primary shadow-sm'
              : 'bg-default/80 text-muted border-default hover:text-highlighted hover:border-primary/40'
          ]"
          @click="setTechFilter(tech)"
        >
          {{ tech }}
        </button>

        <button
          v-if="activeTech"
          type="button"
          class="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-mono text-primary hover:underline cursor-pointer"
          @click="clearTechFilter"
        >
          <UIcon name="i-lucide-x" class="w-3 h-3" />
          {{ t('exp.clear_filter') }} ({{ filteredExperiences.length }})
        </button>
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
          <article class="project-pane flex h-full w-full flex-col p-6 sm:p-7">
            <div class="flex items-start gap-4 mb-4">
              <div class="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-default/60 bg-white p-1.5 shadow-xs">
                <img
                  v-if="item.logo"
                  :src="item.logo"
                  :alt="item.company"
                  width="40"
                  height="40"
                  class="h-full w-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
                <UIcon v-else name="i-lucide-building-2" class="h-6 w-6 text-primary" />
                <span
                  v-if="item.current"
                  class="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-white"
                />
              </div>

              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-2 flex-wrap">
                  <h3 class="text-base sm:text-lg font-bold tracking-tight text-highlighted">
                    {{ t(item.roleKey) }}
                  </h3>
                  <UBadge
                    v-if="item.current"
                    color="primary"
                    variant="solid"
                    size="xs"
                    class="font-mono text-[10px] uppercase"
                  >
                    {{ t('exp.current') }}
                  </UBadge>
                  <UBadge
                    v-else-if="item.badge"
                    color="neutral"
                    variant="subtle"
                    size="xs"
                    class="font-mono text-[10px]"
                  >
                    {{ item.badge }}
                  </UBadge>
                </div>

                <p class="text-xs sm:text-sm font-semibold text-primary mt-0.5">
                  {{ item.company }}
                </p>

                <div class="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted font-mono">
                  <span class="flex items-center gap-1">
                    <UIcon name="i-lucide-calendar" class="w-3.5 h-3.5" />
                    {{ item.period }}
                  </span>
                  <span class="flex items-center gap-1">
                    <UIcon name="i-lucide-map-pin" class="w-3.5 h-3.5" />
                    {{ item.location }}
                  </span>
                </div>
              </div>
            </div>

            <p class="text-xs sm:text-sm text-muted leading-relaxed mb-4">
              {{ t(item.descriptionKey) }}
            </p>

            <!-- Key Achievements -->
            <div class="space-y-2 mb-6">
              <div
                v-for="achKey in item.achievementsKeys"
                :key="achKey"
                class="flex items-start gap-2 text-xs sm:text-sm text-muted"
              >
                <UIcon name="i-lucide-arrow-right" class="w-3.5 h-3.5 text-primary shrink-0 mt-1" />
                <span>{{ t(achKey) }}</span>
              </div>
            </div>

            <!-- Interactive Tech Stack Badges -->
            <div class="mt-auto flex flex-wrap gap-1.5 pt-4 border-t border-default/60">
              <button
                v-for="tech in item.technologies"
                :key="tech"
                type="button"
                class="cursor-pointer"
                @click="setTechFilter(tech)"
              >
                <UBadge
                  :color="activeTech && tech.toLowerCase().includes(activeTech.toLowerCase()) ? 'primary' : 'neutral'"
                  :variant="activeTech && tech.toLowerCase().includes(activeTech.toLowerCase()) ? 'solid' : 'subtle'"
                  size="sm"
                  class="font-mono text-[11px] hover:border-primary/50"
                >
                  {{ tech }}
                </UBadge>
              </button>
            </div>
          </article>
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
        class="mt-6 flex items-center justify-center gap-2"
      >
        <button
          v-for="(item, idx) in filteredExperiences"
          :key="item.id"
          type="button"
          :aria-label="`${item.yearLabel} — ${item.company}`"
          class="h-2 rounded-full transition-all duration-300 cursor-pointer"
          :class="activeIndex === idx ? 'w-6 bg-primary' : 'w-2 bg-muted/60 hover:bg-muted'"
          @click="scrollToSlide(idx)"
        />
      </div>
    </UContainer>
  </section>
</template>
