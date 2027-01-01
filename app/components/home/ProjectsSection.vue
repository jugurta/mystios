<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import ProjectCard from '~/components/projects/ProjectCard.vue'
import type { ProjectItem } from '~/data/projects'

const ProjectModal = defineAsyncComponent(() => import('~/components/projects/ProjectModal.vue'))

const { t } = useI18n()
const localePath = useLocalePath()
const { projects, featuredProjects } = usePortfolio()
const { activeTech, clearTechFilter, matchesTech } = useTechFilter()

const displayedProjects = computed(() => {
  if (!activeTech.value) return featuredProjects.value
  return projects.filter(p => matchesTech(p.technologies))
})

const selectedProject = ref<ProjectItem | null>(null)
const isModalOpen = ref(false)

function handleSelectProject(project: ProjectItem) {
  selectedProject.value = project
  isModalOpen.value = true
}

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
        displayedProjects.value.length - 1,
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
}

function scrollPrev() {
  scrollToSlide(Math.max(0, activeIndex.value - 1))
}

function scrollNext() {
  scrollToSlide(Math.min(displayedProjects.value.length - 1, activeIndex.value + 1))
}

watch(displayedProjects, () => {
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
  <section id="projects" class="py-20 border-b border-default bg-default scroll-mt-16">
    <UContainer>
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
        <SectionHeading
          :badge="t('projects.badge')"
          :title="t('projects.title')"
          :subtitle="t('projects.subtitle')"
          class="mb-0!"
        />

        <div
          v-if="displayedProjects.length > 1"
          class="flex items-center gap-2 shrink-0"
        >
          <UButton
            color="neutral"
            variant="outline"
            size="sm"
            icon="i-lucide-chevron-left"
            :disabled="!canScrollPrev"
            :aria-label="t('projects.prev_slide')"
            class="project-pane-btn ring-0 h-10 w-10 justify-center cursor-pointer disabled:opacity-40"
            @click="scrollPrev"
          />
          <UButton
            color="neutral"
            variant="outline"
            size="sm"
            icon="i-lucide-chevron-right"
            :disabled="!canScrollNext"
            :aria-label="t('projects.next_slide')"
            class="project-pane-btn ring-0 h-10 w-10 justify-center cursor-pointer disabled:opacity-40"
            @click="scrollNext"
          />
        </div>
      </div>

      <div
        v-if="activeTech"
        class="mb-6 flex flex-wrap items-center gap-2 text-xs font-mono"
      >
        <UBadge color="primary" variant="subtle" size="sm">
          {{ t('exp.filtered_by') }}: {{ activeTech }} ({{ displayedProjects.length }})
        </UBadge>
        <button
          type="button"
          class="inline-flex items-center gap-1 text-primary hover:underline cursor-pointer"
          @click="clearTechFilter"
        >
          <UIcon name="i-lucide-x" class="w-3 h-3" />
          {{ t('exp.clear_filter') }}
        </button>
      </div>

      <ul
        v-if="displayedProjects.length > 0"
        ref="carouselRef"
        class="relative flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2"
        @scroll.passive="updateCarouselState"
      >
        <li
          v-for="project in displayedProjects"
          :key="project.id"
          class="w-full lg:w-[calc(50%-0.75rem)] shrink-0 snap-start flex"
        >
          <ProjectCard
            class="w-full"
            :project="project"
            @select="handleSelectProject"
          />
        </li>
      </ul>

      <p
        v-else
        class="text-sm text-muted text-center py-8 font-mono"
      >
        {{ t('exp.no_matches') }}
      </p>

      <div class="mt-7 flex flex-wrap items-center justify-between gap-4">
        <UButton
          color="neutral"
          variant="link"
          size="sm"
          trailing-icon="i-lucide-arrow-right"
          :to="localePath('/projects')"
          class="px-0 rounded-full text-muted hover:text-highlighted"
        >
          {{ t('projects.view_all') }}
        </UButton>

        <div
          v-if="displayedProjects.length > 1"
          class="flex items-center gap-2"
          role="tablist"
        >
          <button
            v-for="(project, idx) in displayedProjects"
            :key="project.id"
            type="button"
            role="tab"
            :aria-selected="activeIndex === idx"
            :aria-label="project.title"
            class="h-2 rounded-full transition-all duration-300 cursor-pointer"
            :class="activeIndex === idx ? 'w-6 bg-primary' : 'w-2 bg-muted/60 hover:bg-muted'"
            @click="scrollToSlide(idx)"
          />
        </div>
      </div>

      <ProjectModal
        v-model:open="isModalOpen"
        :project="selectedProject"
      />
    </UContainer>
  </section>
</template>
