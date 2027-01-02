<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import ProjectCard from '~/components/projects/ProjectCard.vue'
import type { ProjectItem } from '~/data/projects'

const ProjectModal = defineAsyncComponent(() => import('~/components/projects/ProjectModal.vue'))

const { t } = useI18n()
const localePath = useLocalePath()
const { projects } = usePortfolio()

const activeCategory = ref<'all' | 'enterprise' | 'open-source' | 'architecture'>('all')

const categories = computed(() => [
  { id: 'all', label: t('projects.filter_all') },
  { id: 'enterprise', label: t('projects.filter_enterprise') },
  { id: 'open-source', label: t('projects.filter_opensource') },
  { id: 'architecture', label: t('projects.filter_architecture') }
])

const filteredProjects = computed(() => {
  if (activeCategory.value === 'all') {
    return projects
  }
  return projects.filter(p => p.category === activeCategory.value)
})

const selectedProject = ref<ProjectItem | null>(null)
const isModalOpen = ref(false)

function handleSelectProject(project: ProjectItem) {
  selectedProject.value = project
  isModalOpen.value = true
}

useSeoMeta({
  title: () => t('projects.title'),
  description: () => t('projects.subtitle'),
  ogTitle: () => `Jugurtha AIT OUFELLA · ${t('projects.title')}`,
  ogDescription: () => t('projects.subtitle'),
  ogImage: 'https://mystios.vercel.app/images/avatar.png',
  twitterCard: 'summary_large_image',
  twitterTitle: () => `Jugurtha AIT OUFELLA · ${t('projects.title')}`,
  twitterDescription: () => t('projects.subtitle'),
  twitterImage: 'https://mystios.vercel.app/images/avatar.png'
})
</script>

<template>
  <div class="py-10 sm:py-16">
    <UContainer>
      <!-- Breadcrumb / Back Navigation -->
      <div class="mb-6">
        <UButton
          color="neutral"
          variant="ghost"
          size="sm"
          icon="i-lucide-arrow-left"
          :to="localePath('/')"
          class="rounded-full cursor-pointer"
        >
          {{ t('nav.home') }}
        </UButton>
      </div>

      <SectionHeading
        as="h1"
        :badge="t('projects.badge')"
        :title="t('projects.view_archive')"
        :subtitle="t('projects.subtitle')"
      />

      <!-- Category Filter Tabs -->
      <div class="flex items-center gap-2 overflow-x-auto no-scrollbar sm:flex-wrap mb-8 pb-4 border-b border-default">
        <UButton
          v-for="cat in categories"
          :key="cat.id"
          :color="activeCategory === cat.id ? 'primary' : 'neutral'"
          :variant="activeCategory === cat.id ? 'solid' : 'ghost'"
          size="sm"
          class="shrink-0 rounded-full cursor-pointer text-xs font-mono"
          @click="activeCategory = (cat.id as any)"
        >
          {{ cat.label }}
        </UButton>
      </div>

      <!-- Projects Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
        <ProjectCard
          v-for="project in filteredProjects"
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
  </div>
</template>
