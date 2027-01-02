<script setup lang="ts">
import type { ProjectItem } from '~/data/projects'
import KiabiCheckoutVisual from '~/components/projects/visuals/KiabiCheckoutVisual.vue'
import DynamicDatesVisual from '~/components/projects/visuals/DynamicDatesVisual.vue'
import PopiStreamVisual from '~/components/projects/visuals/PopiStreamVisual.vue'
import SequoyaHubVisual from '~/components/projects/visuals/SequoyaHubVisual.vue'
import BillingLabsVisual from '~/components/projects/visuals/BillingLabsVisual.vue'
import ArchitectureRingsVisual from '~/components/projects/visuals/ArchitectureRingsVisual.vue'

defineProps<{
  project: ProjectItem
}>()
</script>

<template>
  <div
    data-testid="project-visual"
    role="img"
    :aria-label="project.title"
    class="relative overflow-hidden rounded-[0.875rem] aspect-[8/5] border border-default/60 bg-gradient-to-br from-muted/50 via-default to-primary/10 dark:from-muted/30 dark:via-default/80 dark:to-primary/15 select-none"
  >
    <div class="absolute inset-0 bg-dot-grid opacity-30 text-muted pointer-events-none" />
    <div class="absolute -top-12 -right-12 h-40 w-40 rounded-full pointer-events-none [background:radial-gradient(closest-side,color-mix(in_srgb,var(--ui-primary)_18%,transparent),transparent)]" />
    <div class="absolute -bottom-10 -left-10 h-32 w-32 rounded-full pointer-events-none [background:radial-gradient(closest-side,color-mix(in_srgb,var(--ui-primary)_14%,transparent),transparent)]" />

    <KiabiCheckoutVisual v-if="project.id === 'kiabi-checkout'" />
    <DynamicDatesVisual v-else-if="project.id === 'dynamic-dates'" />
    <PopiStreamVisual v-else-if="project.id === 'popi'" />
    <SequoyaHubVisual v-else-if="project.id === 'sequoya'" />
    <BillingLabsVisual v-else-if="project.id === 'spikeelabs'" />
    <ArchitectureRingsVisual v-else-if="project.id === 'cleanarchitecture' || project.id === 'hexagonal'" />

    <div
      v-else
      class="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 pb-8 pt-6"
    >
      <div class="anim-float relative flex items-center gap-3 rounded-2xl border border-default bg-default/90 px-4 py-3 shadow-sm backdrop-blur-sm">
        <span class="anim-pulse-ring absolute -inset-1 rounded-2xl border border-primary/30 pointer-events-none" />
        <UIcon name="i-lucide-braces" class="h-6 w-6 text-primary" />
        <div class="space-y-1">
          <div class="h-2 w-20 rounded-full bg-primary/50" />
          <div class="h-2 w-14 rounded-full bg-muted/60" />
        </div>
      </div>
    </div>

    <span class="absolute bottom-3 left-3 z-20 rounded-full border border-default/60 bg-default/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-highlighted backdrop-blur-sm">
      {{ project.clientOrOrg || 'Open Source' }}
    </span>

    <div class="absolute top-3 right-3 z-20">
      <slot />
    </div>
  </div>
</template>
