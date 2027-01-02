<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'

const { t } = useI18n()

const steps = computed(() => [
  {
    num: t('company.process.s1_num'),
    icon: 'i-lucide-layers',
    title: t('company.process.s1_title'),
    desc: t('company.process.s1_desc')
  },
  {
    num: t('company.process.s2_num'),
    icon: 'i-lucide-sparkles',
    title: t('company.process.s2_title'),
    desc: t('company.process.s2_desc')
  },
  {
    num: t('company.process.s3_num'),
    icon: 'i-lucide-rocket',
    title: t('company.process.s3_title'),
    desc: t('company.process.s3_desc')
  },
  {
    num: t('company.process.s4_num'),
    icon: 'i-lucide-activity',
    title: t('company.process.s4_title'),
    desc: t('company.process.s4_desc')
  }
])

const {
  carouselRef,
  activeIndex,
  updateCarouselState,
  scrollToSlide
} = useHorizontalCarousel(steps)
</script>

<template>
  <section id="process" class="section-auto py-12 sm:py-20 border-b border-default bg-muted/15 scroll-mt-16">
    <UContainer>
      <SectionHeading
        :badge="t('company.process.badge')"
        :title="t('company.process.title')"
        :subtitle="t('company.process.subtitle')"
      />

      <!-- Mobile Quick Step Pills -->
      <div class="flex items-center gap-2 mb-4 sm:hidden" role="tablist">
        <button
          v-for="(step, idx) in steps"
          :key="step.num"
          type="button"
          role="tab"
          :aria-selected="activeIndex === idx"
          :aria-label="`${step.num} — ${step.title}`"
          class="flex-1 rounded-full border py-1.5 text-center font-mono text-xs font-bold transition-all cursor-pointer"
          :class="activeIndex === idx
            ? 'border-primary bg-primary text-inverted shadow-xs'
            : 'border-default bg-default/80 text-muted'"
          @click="scrollToSlide(idx)"
        >
          {{ step.num }}
        </button>
      </div>

      <ul
        ref="carouselRef"
        class="flex gap-3.5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5 sm:overflow-visible sm:pb-0"
        @scroll.passive="updateCarouselState"
      >
        <li
          v-for="step in steps"
          :key="step.num"
          class="w-[84%] sm:w-auto shrink-0 snap-start flex"
        >
          <div class="bento-card w-full p-5 sm:p-6 flex flex-col justify-between gap-4 bg-default/80">
            <div class="space-y-3 sm:space-y-4">
              <div class="flex items-center justify-between">
                <div class="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <UIcon :name="step.icon" class="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span class="font-mono text-xs font-bold text-primary px-2.5 py-1 rounded-full border border-primary/25 bg-primary/5">
                  {{ step.num }}
                </span>
              </div>

              <h3 class="text-base font-bold text-highlighted">
                {{ step.title }}
              </h3>

              <p class="text-xs sm:text-sm text-muted leading-relaxed">
                {{ step.desc }}
              </p>
            </div>
          </div>
        </li>
      </ul>
    </UContainer>
  </section>
</template>
