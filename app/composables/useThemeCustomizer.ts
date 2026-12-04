export interface PaletteOption {
  id: string
  label: string
  hex: string
}

export const availablePalettes: PaletteOption[] = [
  { id: 'green', label: 'Green', hex: '#22c55e' },
  { id: 'teal', label: 'Teal', hex: '#14b8a6' },
  { id: 'cyan', label: 'Cyan', hex: '#06b6d4' },
  { id: 'blue', label: 'Blue', hex: '#3b82f6' },
  { id: 'indigo', label: 'Indigo', hex: '#6366f1' },
  { id: 'violet', label: 'Violet', hex: '#8b5cf6' },
  { id: 'purple', label: 'Purple', hex: '#a855f7' },
  { id: 'pink', label: 'Pink', hex: '#ec4899' },
  { id: 'rose', label: 'Rose', hex: '#f43f5e' },
  { id: 'red', label: 'Red', hex: '#ef4444' },
  { id: 'orange', label: 'Orange', hex: '#f97316' },
  { id: 'amber', label: 'Amber', hex: '#f59e0b' },
  { id: 'yellow', label: 'Yellow', hex: '#eab308' }
]

export function useThemeCustomizer() {
  const appConfig = useAppConfig()
  const colorMode = useColorMode()

  const colorCookie = useCookie<string>('portfolio-primary-color', {
    default: () => 'green',
    watch: 'shallow'
  })

  // Initialize from cookie on client and server
  if (colorCookie.value && appConfig.ui?.colors) {
    appConfig.ui.colors.primary = colorCookie.value
  }

  const currentPrimary = computed({
    get() {
      return (appConfig.ui?.colors?.primary as string) || colorCookie.value || 'green'
    },
    set(newColor: string) {
      if (appConfig.ui?.colors) {
        appConfig.ui.colors.primary = newColor
      }
      colorCookie.value = newColor
    }
  })

  function setPrimaryColor(colorId: string) {
    currentPrimary.value = colorId
  }

  function setMode(mode: 'light' | 'dark' | 'system') {
    colorMode.preference = mode
  }

  return {
    availablePalettes,
    currentPrimary,
    setPrimaryColor,
    colorMode,
    setMode
  }
}
