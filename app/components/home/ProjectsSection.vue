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

const {
  carouselRef,
  activeIndex,
  canScrollPrev,
  canScrollNext,
  updateCarouselState,
  scrollToSlide,
  scrollPrev,
  scrollNext
} = useHorizontalCarousel(displayedProjects)

const selectedProject = ref<ProjectItem | null>(null)
const isModalOpen = ref(false)

function handleSelectProject(project: ProjectItem) {
  selectedProject.value = project
  isModalOpen.value = true
}
</script>

<template>
  <section id="projects" class="section-auto py-12 sm:py-20 border-b border-default bg-default scroll-mt-16">
    <UContainer>
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-10">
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
        class="relative flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2"
        @scroll.passive="updateCarouselState"
      >
        <li
          v-for="project in displayedProjects"
          :key="project.id"
          class="w-[88%] sm:w-full lg:w-[calc(50%-0.75rem)] shrink-0 snap-start flex"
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
          class="flex items-center gap-0.5"
          role="tablist"
        >
          <button
            v-for="(project, idx) in displayedProjects"
            :key="project.id"
            type="button"
            role="tab"
            :aria-selected="activeIndex === idx"
            :aria-label="project.title"
            class="inline-flex h-6 min-w-6 items-center justify-center px-1 rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            @click="scrollToSlide(idx)"
          >
            <span
              class="block h-2 rounded-full transition-all duration-300"
              :class="activeIndex === idx ? 'w-6 bg-primary' : 'w-2 bg-muted/60 hover:bg-muted'"
            />
          </button>
        </div>
      </div>

      <ProjectModal
        v-model:open="isModalOpen"
        :project="selectedProject"
      />
    </UContainer>
  </section>
</template>
