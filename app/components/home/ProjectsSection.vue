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
</script>

<template>
  <section id="projects" class="py-20 border-b border-default bg-default scroll-mt-16">
    <UContainer>
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <SectionHeading
          :badge="t('projects.badge')"
          :title="t('projects.title')"
          :subtitle="t('projects.subtitle')"
          class="mb-0!"
        />

        <UButton
          color="neutral"
          variant="outline"
          size="md"
          icon="i-lucide-arrow-right"
          trailing
          :to="localePath('/projects')"
          class="shrink-0"
        >
          {{ t('projects.view_all') }}
        </UButton>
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

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        <ProjectCard
          v-for="project in displayedProjects"
          :key="project.id"
          :project="project"
          @select="handleSelectProject"
        />
      </div>

      <p
        v-if="displayedProjects.length === 0"
        class="text-sm text-muted text-center py-8 font-mono"
      >
        {{ t('exp.no_matches') }}
      </p>

      <ProjectModal
        v-model:open="isModalOpen"
        :project="selectedProject"
      />
    </UContainer>
  </section>
</template>
