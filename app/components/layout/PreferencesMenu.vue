<script setup lang="ts">
import { isLightHexColor, type BackgroundOption } from '~/composables/useThemeCustomizer'
import LocaleFlag from '~/components/common/LocaleFlag.vue'

const { locale, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const router = useRouter()

const {
  availablePalettes,
  availableBackgrounds,
  currentPrimary,
  currentBackground,
  currentBackgroundLabel,
  isCustomBackground,
  colorMode,
  setMode,
  setPrimaryColor,
  setBackgroundColor,
  resetBackgroundColor
} = useThemeCustomizer()

const languageOptions = [
  { code: 'en' as const, label: 'English' },
  { code: 'fr' as const, label: 'Français' }
]

function switchLanguage(code: 'en' | 'fr') {
  const path = switchLocalePath(code)
  if (path) router.push(path)
}

const themeOptions = computed(() => [
  { value: 'light' as const, label: t('nav.light'), icon: 'i-lucide-sun' },
  { value: 'dark' as const, label: t('nav.dark'), icon: 'i-lucide-moon' },
  { value: 'system' as const, label: t('nav.system'), icon: 'i-lucide-monitor' }
])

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
      icon="i-lucide-sliders-horizontal"
      :aria-label="t('nav.preferences')"
      class="cursor-pointer"
    />

    <template #content>
      <div class="p-3.5 w-72 space-y-3.5">
        <!-- Language Section -->
        <div>
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-semibold text-muted uppercase tracking-wider">
              {{ t('nav.switch_lang') }}
            </span>
            <span class="text-xs uppercase font-mono font-medium text-highlighted">
              {{ locale }}
            </span>
          </div>

          <div class="grid grid-cols-2 gap-1.5">
            <button
              v-for="lang in languageOptions"
              :key="lang.code"
              type="button"
              :aria-pressed="locale === lang.code"
              class="inline-flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              :class="locale === lang.code
                ? 'border-primary bg-primary/10 text-primary font-semibold'
                : 'border-default bg-muted/30 text-muted hover:text-highlighted hover:bg-muted/70'"
              @click="switchLanguage(lang.code)"
            >
              <LocaleFlag :locale="lang.code" />
              <span>{{ lang.label }}</span>
              <UIcon v-if="locale === lang.code" name="i-lucide-check" class="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>
        </div>

        <!-- Theme Section -->
        <div class="pt-3 border-t border-default">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-semibold text-muted uppercase tracking-wider">
              {{ t('nav.theme') }}
            </span>
          </div>

          <div class="grid grid-cols-3 gap-1.5">
            <button
              v-for="opt in themeOptions"
              :key="opt.value"
              type="button"
              :aria-pressed="colorMode.preference === opt.value"
              class="inline-flex items-center justify-center gap-1 rounded-lg border px-2 py-1.5 text-xs font-medium transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              :class="colorMode.preference === opt.value
                ? 'border-primary bg-primary/10 text-primary font-semibold'
                : 'border-default bg-muted/30 text-muted hover:text-highlighted hover:bg-muted/70'"
              @click="setMode(opt.value)"
            >
              <UIcon :name="opt.icon" class="w-3.5 h-3.5 shrink-0" />
              <span class="truncate">{{ opt.label }}</span>
            </button>
          </div>
        </div>

        <!-- Accent Color Section -->
        <div class="pt-3 border-t border-default">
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
