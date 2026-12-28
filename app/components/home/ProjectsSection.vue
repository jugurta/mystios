<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import ProjectCard from '~/components/projects/ProjectCard.vue'
import type { ProjectItem } from '~/data/projects'

const ProjectModal = defineAsyncComponent(() => import('~/components/projects/ProjectModal.vue'))

const { t } = useI18n()
const localePath = useLocalePath()
const { featuredProjects } = usePortfolio()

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

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        <ProjectCard
          v-for="project in featuredProjects"
          :key="project.id"
          :project="project"
          @select="handleSelectProject"
        />
      </div>

      <ProjectModal
        v-model:open="isModalOpen"
        :project="selectedProject"
      />
    </UContainer>
  </section>
</template>
