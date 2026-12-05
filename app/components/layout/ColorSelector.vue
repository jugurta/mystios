<script setup lang="ts">
import { isLightHexColor, type BackgroundOption } from '~/composables/useThemeCustomizer'

const { t } = useI18n()
const {
  availablePalettes,
  availableBackgrounds,
  currentPrimary,
  currentBackground,
  currentBackgroundLabel,
  isCustomBackground,
  colorMode,
  setPrimaryColor,
  setBackgroundColor,
  resetBackgroundColor
} = useThemeCustomizer()

function getBackgroundSwatchHex(option: BackgroundOption): string {
  if (option.id === 'default' && colorMode.preference === 'dark') {
    return '#000000'
  }
  return colorMode.value === 'dark' ? option.dark.bg : option.light.bg
}

const customPickerValue = computed(() => {
  if (isCustomBackground.value) {
    return currentBackground.value
  }
  const activePreset = availableBackgrounds.find(bg => bg.id === currentBackground.value)
  if (activePreset) {
    return getBackgroundSwatchHex(activePreset)
  }
  return colorMode.value === 'dark' ? '#18181b' : '#ffffff'
})

function onCustomColorInput(event: Event) {
  const target = event.target as HTMLInputElement | null
  if (target?.value) {
    setBackgroundColor(target.value)
  }
}
</script>

<template>
  <UPopover>
    <UButton
      color="neutral"
      variant="ghost"
      size="sm"
      icon="i-lucide-palette"
      :aria-label="t('nav.color_settings')"
      class="cursor-pointer"
    />

    <template #content>
      <div class="p-3.5 w-72 space-y-3.5">
        <!-- Accent Color Section -->
        <div>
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
              data-testid="accent-swatch"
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

        <!-- Background Color Section -->
        <div class="pt-3 border-t border-default">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-semibold text-muted uppercase tracking-wider">
              {{ t('nav.background_color') }}
            </span>
            <span class="text-xs font-medium text-highlighted font-mono">
              {{ currentBackgroundLabel }}
            </span>
          </div>

          <div class="grid grid-cols-5 gap-2">
            <button
              v-for="bg in availableBackgrounds"
              :key="bg.id"
              type="button"
              data-testid="background-swatch"
              :data-background-id="bg.id"
              :aria-label="`${bg.label} ${t('nav.background_color')}`"
              :title="bg.label"
              class="relative w-8 h-8 rounded-full border border-default flex items-center justify-center transition-all duration-200 hover:scale-110 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              :class="currentBackground === bg.id ? 'ring-2 ring-primary ring-offset-2' : ''"
              :style="{ backgroundColor: getBackgroundSwatchHex(bg) }"
              @click="setBackgroundColor(bg.id)"
            >
              <UIcon
                v-if="currentBackground === bg.id"
                name="i-lucide-check"
                class="w-4 h-4"
                :class="isLightHexColor(getBackgroundSwatchHex(bg)) ? 'text-zinc-900' : 'text-white'"
              />
            </button>
          </div>

          <!-- Custom Color Picker & Reset -->
          <div class="mt-3 flex items-center justify-between gap-2">
            <label
              class="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-default bg-muted/40 hover:border-primary/60 transition-colors cursor-pointer text-xs font-medium text-default"
              :class="isCustomBackground ? 'ring-1 ring-primary border-primary' : ''"
            >
              <span
                class="relative w-4 h-4 rounded-full border border-default shrink-0 overflow-hidden"
                :style="{ backgroundColor: customPickerValue }"
              >
                <input
                  type="color"
                  data-testid="custom-bg-input"
                  :value="customPickerValue"
                  :aria-label="t('nav.custom_background')"
                  class="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                  @input="onCustomColorInput"
                >
              </span>
              <span>{{ t('nav.custom_color') }}</span>
            </label>

            <UButton
              v-if="currentBackground !== 'default'"
              color="neutral"
              variant="ghost"
              size="xs"
              icon="i-lucide-rotate-ccw"
              data-testid="reset-bg-button"
              class="cursor-pointer"
              @click="resetBackgroundColor"
            >
              {{ t('nav.reset_background') }}
            </UButton>
          </div>
        </div>
      </div>
    </template>
  </UPopover>
</template>
