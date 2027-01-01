<script setup lang="ts">
import type { ProjectItem } from '~/data/projects'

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
  <div class="group flex flex-col justify-between rounded-2xl border border-default bg-default p-6 shadow-xs hover:border-primary/60 hover:shadow-md transition-all duration-200">
    <div class="space-y-4">
      <!-- Preview Image or Architectural Banner -->
      <div v-if="project.image" class="relative overflow-hidden rounded-xl bg-muted/40 aspect-video flex items-center justify-center border border-default">
        <img
          :src="project.image"
          :alt="project.title"
          width="400"
          height="225"
          class="w-full h-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        <UBadge
          :color="categoryColor"
          variant="solid"
          size="xs"
          class="absolute top-3 right-3 font-mono text-[10px] uppercase tracking-wider"
        >
          {{ t(`projects.categories.${project.category}`) }}
        </UBadge>
      </div>

      <div v-else class="relative overflow-hidden rounded-xl bg-muted/30 aspect-video flex flex-col items-center justify-center border border-default p-6 text-center">
        <UIcon name="i-lucide-binary" class="w-10 h-10 text-primary mb-2 opacity-80" />
        <span class="text-xs font-mono font-semibold text-highlighted">
          {{ project.clientOrOrg || 'Open Source' }}
        </span>
        <UBadge
          :color="categoryColor"
          variant="solid"
          size="xs"
          class="absolute top-3 right-3 font-mono text-[10px] uppercase tracking-wider"
        >
          {{ t(`projects.categories.${project.category}`) }}
        </UBadge>
      </div>

      <!-- Header & Context -->
      <div class="space-y-1">
        <div class="flex items-center justify-between text-xs font-mono text-muted">
          <span>{{ project.clientOrOrg }}</span>
        </div>
        <h3 class="text-base sm:text-lg font-bold text-highlighted group-hover:text-primary transition-colors">
          {{ project.title }}
        </h3>
      </div>

      <!-- Description -->
      <p class="text-xs sm:text-sm text-muted leading-relaxed line-clamp-3">
        {{ t(project.descriptionKey) }}
      </p>

      <!-- Architecture Highlights Note -->
      <div v-if="project.architectureHighlightsKey" class="p-3 rounded-lg bg-muted/40 border border-default/70 text-xs">
        <div class="flex items-center gap-1.5 font-semibold text-highlighted mb-1">
          <UIcon name="i-lucide-layers" class="w-3.5 h-3.5 text-primary" />
          <span>{{ t('projects.highlights_label') }}</span>
        </div>
        <p class="text-[11px] text-muted leading-relaxed">
          {{ t(project.architectureHighlightsKey) }}
        </p>
      </div>
    </div>

    <!-- Tech Badges & Actions Footer -->
    <div class="pt-6 mt-6 border-t border-default space-y-4">
      <div class="flex flex-wrap gap-1.5">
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

      <div class="flex items-center justify-between gap-2 pt-1">
        <UButton
          v-if="project.githubUrl"
          color="neutral"
          variant="outline"
          size="xs"
          icon="i-simple-icons-github"
          :to="project.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ t('projects.github_link') }}
        </UButton>

        <UButton
          v-if="project.liveUrl"
          color="primary"
          variant="solid"
          size="xs"
          icon="i-lucide-external-link"
          :to="project.liveUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ t('projects.live_link') }}
        </UButton>

        <UButton
          color="neutral"
          variant="ghost"
          size="xs"
          icon="i-lucide-info"
          class="cursor-pointer ml-auto"
          @click="emit('select', project)"
        >
          {{ t('projects.details') }}
        </UButton>
      </div>
    </div>
  </div>
</template>
