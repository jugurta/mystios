<script setup lang="ts">
const { t } = useI18n()
const { availablePalettes, currentPrimary, setPrimaryColor } = useThemeCustomizer()
</script>

<template>
  <UPopover>
    <UButton
      color="neutral"
      variant="ghost"
      size="sm"
      icon="i-lucide-palette"
      :aria-label="t('nav.accent_color')"
      class="cursor-pointer"
    />

    <template #content>
      <div class="p-3 w-64">
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-semibold text-muted uppercase tracking-wider">
            {{ t('nav.accent_color') }}
          </span>
          <span class="text-xs capitalize font-medium text-highlighted">
            {{ currentPrimary }}
          </span>
        </div>

        <div class="grid grid-cols-5 gap-2">
          <button
            v-for="palette in availablePalettes"
            :key="palette.id"
            type="button"
            :aria-label="palette.label"
            :title="palette.label"
            class="relative w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            :class="currentPrimary === palette.id ? 'ring-2 ring-primary ring-offset-2' : ''"
            :style="{ backgroundColor: palette.hex }"
            @click="setPrimaryColor(palette.id)"
          >
            <UIcon
              v-if="currentPrimary === palette.id"
              name="i-lucide-check"
              class="w-4 h-4 text-white drop-shadow-sm"
            />
          </button>
        </div>
      </div>
    </template>
  </UPopover>
</template>
