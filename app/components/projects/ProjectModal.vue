<script setup lang="ts">
import type { ProjectItem } from '~/data/projects'

const props = defineProps<{
  project: ProjectItem | null
  open: boolean
}>()

const emit = defineEmits<{
  (e: 'update:open', value: boolean): void
}>()

const { t } = useI18n()

const isOpen = computed({
  get: () => props.open,
  set: (val: boolean) => emit('update:open', val)
})
</script>

<template>
  <UModal
    v-model:open="isOpen"
    :title="project?.title || t('projects.modal_title_fallback')"
    :description="project?.clientOrOrg || t('projects.modal_desc_fallback')"
  >
    <template #content>
      <div v-if="project" class="p-6 space-y-6">
        <!-- Image Preview if available -->
        <div v-if="project.image" class="overflow-hidden rounded-xl border border-default bg-muted/40 p-4 aspect-video flex items-center justify-center">
          <img
            :src="project.image"
            :alt="project.title"
            class="max-h-full max-w-full object-contain"
          />
        </div>

        <!-- Description -->
        <div class="space-y-2">
          <h4 class="text-xs font-mono uppercase tracking-wider font-semibold text-muted">
            {{ t('projects.overview') }}
          </h4>
          <p class="text-sm text-highlighted leading-relaxed">
            {{ t(project.descriptionKey) }}
          </p>
        </div>

        <!-- Architecture Highlights -->
        <div v-if="project.architectureHighlightsKey" class="p-4 rounded-xl border border-default bg-muted/30 space-y-1.5">
          <div class="flex items-center gap-2 text-xs font-mono font-semibold text-primary">
            <UIcon name="i-lucide-layers" class="w-4 h-4" />
            <span>{{ t('projects.highlights_label') }}</span>
          </div>
          <p class="text-xs text-muted leading-relaxed">
            {{ t(project.architectureHighlightsKey) }}
          </p>
        </div>

        <!-- Technologies -->
        <div class="space-y-2">
          <h4 class="text-xs font-mono uppercase tracking-wider font-semibold text-muted">
            {{ t('projects.tech_stack') }}
          </h4>
          <div class="flex flex-wrap gap-1.5">
            <UBadge
              v-for="tech in project.technologies"
              :key="tech"
              color="primary"
              variant="subtle"
              size="md"
              class="font-mono text-xs"
            >
              {{ tech }}
            </UBadge>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex items-center justify-end gap-3 pt-4 border-t border-default">
          <UButton
            v-if="project.githubUrl"
            color="neutral"
            variant="outline"
            size="sm"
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
            size="sm"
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
            size="sm"
            @click="isOpen = false"
          >
            {{ t('projects.close') }}
          </UButton>
        </div>
      </div>
    </template>
  </UModal>
</template>
