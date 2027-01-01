<script setup lang="ts">
import type { ProjectItem } from '~/data/projects'
import ProjectVisual from '~/components/projects/ProjectVisual.vue'

const props = defineProps<{
  project: ProjectItem
}>()

const emit = defineEmits<{
  (e: 'select', project: ProjectItem): void
}>()

const { t } = useI18n()

const categoryColor = computed(() => {
  switch (props.project.category) {
    case 'enterprise':
      return 'primary'
    case 'open-source':
      return 'neutral'
    case 'architecture':
      return 'primary'
    default:
      return 'neutral'
  }
})
</script>

<template>
  <div class="project-pane group flex h-full flex-col p-2.5">
    <!-- Animated Project Visual -->
    <ProjectVisual :project="project">
      <UBadge
        :color="categoryColor"
        variant="solid"
        size="xs"
        class="font-mono text-[10px] uppercase tracking-wider"
      >
        {{ t(`projects.categories.${project.category}`) }}
      </UBadge>
    </ProjectVisual>

    <!-- Editorial Card Body -->
    <div class="flex flex-1 flex-col p-4 sm:p-5">
      <div v-if="project.clientOrOrg" class="text-xs font-mono text-muted">
        {{ project.clientOrOrg }}
      </div>

      <h3 class="mt-1 text-xl sm:text-2xl font-bold tracking-[-0.025em] leading-[1.15] text-highlighted group-hover:text-primary transition-colors">
        {{ project.title }}
      </h3>

      <p class="mt-2.5 text-sm text-muted leading-relaxed">
        {{ t(project.descriptionKey) }}
      </p>

      <!-- Architecture Highlights Note -->
      <div
        v-if="project.architectureHighlightsKey"
        class="mt-4 p-3 rounded-xl bg-muted/35 border border-default/60 text-xs"
      >
        <div class="flex items-center gap-1.5 font-semibold text-highlighted mb-1">
          <UIcon name="i-lucide-layers" class="w-3.5 h-3.5 text-primary" />
          <span>{{ t('projects.highlights_label') }}</span>
        </div>
        <p class="text-[11px] text-muted leading-relaxed">
          {{ t(project.architectureHighlightsKey) }}
        </p>
      </div>

      <!-- Tech Stack Pills -->
      <div class="mt-4 mb-6 flex flex-wrap gap-1.5">
        <UBadge
          v-for="tech in project.technologies"
          :key="tech"
          color="neutral"
          variant="subtle"
          size="sm"
          class="font-mono text-[10px]"
        >
          {{ tech }}
        </UBadge>
      </div>

      <!-- Actions Footer -->
      <div class="mt-auto flex flex-wrap items-center gap-2 pt-4 border-t border-default/60">
        <UButton
          v-if="project.liveUrl"
          color="primary"
          variant="solid"
          size="sm"
          trailing-icon="i-lucide-arrow-up-right"
          :to="project.liveUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-full"
        >
          {{ t('projects.live_link') }}
        </UButton>

        <UButton
          v-if="project.githubUrl"
          color="neutral"
          variant="outline"
          size="sm"
          icon="i-simple-icons-github"
          trailing-icon="i-lucide-arrow-up-right"
          :to="project.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="project-pane-btn ring-0"
        >
          {{ t('projects.github_link') }}
        </UButton>

        <UButton
          color="neutral"
          variant="ghost"
          size="sm"
          icon="i-lucide-info"
          class="rounded-full cursor-pointer ml-auto"
          @click="emit('select', project)"
        >
          {{ t('projects.details') }}
        </UButton>
      </div>
    </div>
  </div>
</template>
