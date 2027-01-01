<script setup lang="ts">
import type { ExperienceItem } from '~/data/experience'

defineProps<{
  item: ExperienceItem
  activeTech: string | null
}>()

const emit = defineEmits<{
  (e: 'selectTech', tech: string): void
}>()

const { t } = useI18n()
</script>

<template>
  <article class="project-pane flex h-full w-full flex-col p-6 sm:p-7">
    <div class="flex items-start gap-4 mb-4">
      <div class="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-default/60 bg-white p-1.5 shadow-xs">
        <img
          v-if="item.logo"
          :src="item.logo"
          :alt="item.company"
          width="40"
          height="40"
          class="h-full w-full object-contain"
          loading="lazy"
          decoding="async"
        />
        <UIcon v-else name="i-lucide-building-2" class="h-6 w-6 text-primary" />
        <span
          v-if="item.current"
          class="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-white"
        />
      </div>

      <div class="min-w-0 flex-1">
        <div class="flex items-center gap-2 flex-wrap">
          <h3 class="text-base sm:text-lg font-bold tracking-tight text-highlighted">
            {{ t(item.roleKey) }}
          </h3>
          <UBadge
            v-if="item.current"
            color="primary"
            variant="solid"
            size="xs"
            class="font-mono text-[10px] uppercase"
          >
            {{ t('exp.current') }}
          </UBadge>
          <UBadge
            v-else-if="item.badge"
            color="neutral"
            variant="subtle"
            size="xs"
            class="font-mono text-[10px]"
          >
            {{ item.badge }}
          </UBadge>
        </div>

        <p class="text-xs sm:text-sm font-semibold text-primary mt-0.5">
          {{ item.company }}
        </p>

        <div class="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted font-mono">
          <span class="flex items-center gap-1">
            <UIcon name="i-lucide-calendar" class="w-3.5 h-3.5" />
            {{ item.period }}
          </span>
          <span class="flex items-center gap-1">
            <UIcon name="i-lucide-map-pin" class="w-3.5 h-3.5" />
            {{ item.location }}
          </span>
        </div>
      </div>
    </div>

    <p class="text-xs sm:text-sm text-muted leading-relaxed mb-4">
      {{ t(item.descriptionKey) }}
    </p>

    <!-- Key Achievements -->
    <div class="space-y-2 mb-6">
      <div
        v-for="achKey in item.achievementsKeys"
        :key="achKey"
        class="flex items-start gap-2 text-xs sm:text-sm text-muted"
      >
        <UIcon name="i-lucide-arrow-right" class="w-3.5 h-3.5 text-primary shrink-0 mt-1" />
        <span>{{ t(achKey) }}</span>
      </div>
    </div>

    <!-- Interactive Tech Stack Badges -->
    <div class="mt-auto flex flex-wrap gap-1.5 pt-4 border-t border-default/60">
      <button
        v-for="tech in item.technologies"
        :key="tech"
        type="button"
        class="cursor-pointer"
        @click="emit('selectTech', tech)"
      >
        <UBadge
          :color="activeTech && tech.toLowerCase().includes(activeTech.toLowerCase()) ? 'primary' : 'neutral'"
          :variant="activeTech && tech.toLowerCase().includes(activeTech.toLowerCase()) ? 'solid' : 'subtle'"
          size="sm"
          class="font-mono text-[11px] hover:border-primary/50"
        >
          {{ tech }}
        </UBadge>
      </button>
    </div>
  </article>
</template>
