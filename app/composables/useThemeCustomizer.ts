export interface PaletteOption {
  id: string
  label: string
  hex: string
}

export interface BackgroundSurfaceTokens {
  bg: string
  bgMuted: string
  bgElevated: string
  bgAccented: string
  border: string
  borderMuted: string
  borderAccented: string
}

export interface BackgroundOption {
  id: string
  label: string
  neutral: 'zinc' | 'slate' | 'stone' | 'gray' | 'neutral'
  light: BackgroundSurfaceTokens
  dark: BackgroundSurfaceTokens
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

export const availableBackgrounds: BackgroundOption[] = [
  {
    id: 'default',
    label: 'Default',
    neutral: 'zinc',
    light: {
      bg: '#ffffff',
      bgMuted: '#fafafa',
      bgElevated: '#f4f4f5',
      bgAccented: '#e4e4e7',
      border: '#e4e4e7',
      borderMuted: '#e4e4e7',
      borderAccented: '#d4d4d8'
    },
    dark: {
      bg: '#18181b',
      bgMuted: '#27272a',
      bgElevated: '#27272a',
      bgAccented: '#3f3f46',
      border: '#27272a',
      borderMuted: '#3f3f46',
      borderAccented: '#3f3f46'
    }
  },
  {
    id: 'slate',
    label: 'Slate',
    neutral: 'slate',
    light: {
      bg: '#f1f5f9',
      bgMuted: '#e2e8f0',
      bgElevated: '#e2e8f0',
      bgAccented: '#cbd5e1',
      border: '#cbd5e1',
      borderMuted: '#dde5ef',
      borderAccented: '#94a3b8'
    },
    dark: {
      bg: '#0f172a',
      bgMuted: '#1e293b',
      bgElevated: '#1e293b',
      bgAccented: '#334155',
      border: '#1e293b',
      borderMuted: '#334155',
      borderAccented: '#475569'
    }
  },
  {
    id: 'stone',
    label: 'Stone',
    neutral: 'stone',
    light: {
      bg: '#f5f5f4',
      bgMuted: '#e7e5e4',
      bgElevated: '#e7e5e4',
      bgAccented: '#d6d3d1',
      border: '#d6d3d1',
      borderMuted: '#e7e5e4',
      borderAccented: '#a8a29e'
    },
    dark: {
      bg: '#1c1917',
      bgMuted: '#292524',
      bgElevated: '#292524',
      bgAccented: '#44403c',
      border: '#292524',
      borderMuted: '#44403c',
      borderAccented: '#57534e'
    }
  },
  {
    id: 'midnight',
    label: 'Midnight',
    neutral: 'slate',
    light: {
      bg: '#e8edf5',
      bgMuted: '#dce4f0',
      bgElevated: '#d3ddeb',
      bgAccented: '#c3d0e3',
      border: '#c5d2e6',
      borderMuted: '#d4dfee',
      borderAccented: '#9db2d1'
    },
    dark: {
      bg: '#020617',
      bgMuted: '#0b1224',
      bgElevated: '#0f172a',
      bgAccented: '#1e293b',
      border: '#172038',
      borderMuted: '#1e293b',
      borderAccented: '#334155'
    }
  },
  {
    id: 'cream',
    label: 'Cream',
    neutral: 'stone',
    light: {
      bg: '#fdf8ee',
      bgMuted: '#f5ecdb',
      bgElevated: '#efe3cd',
      bgAccented: '#e4d4b7',
      border: '#e5d7be',
      borderMuted: '#efe4d1',
      borderAccented: '#d1be9c'
    },
    dark: {
      bg: '#1e1915',
      bgMuted: '#2a231d',
      bgElevated: '#332b24',
      bgAccented: '#443a31',
      border: '#352d26',
      borderMuted: '#443a31',
      borderAccented: '#594c40'
    }
  },
  {
    id: 'ocean',
    label: 'Ocean',
    neutral: 'slate',
    light: {
      bg: '#eef7ff',
      bgMuted: '#dceeff',
      bgElevated: '#cfe6fd',
      bgAccented: '#b8dafa',
      border: '#c2dff9',
      borderMuted: '#d8ecfd',
      borderAccented: '#93c5f3'
    },
    dark: {
      bg: '#081c2e',
      bgMuted: '#0e2942',
      bgElevated: '#143554',
      bgAccented: '#1d466b',
      border: '#173857',
      borderMuted: '#1f476b',
      borderAccented: '#2c5d87'
    }
  },
  {
    id: 'sage',
    label: 'Sage',
    neutral: 'zinc',
    light: {
      bg: '#eef8f2',
      bgMuted: '#ddf0e5',
      bgElevated: '#d0e8da',
      bgAccented: '#b9dec9',
      border: '#c3e3d1',
      borderMuted: '#d9eee2',
      borderAccented: '#96cca9'
    },
    dark: {
      bg: '#0a1f18',
      bgMuted: '#112e24',
      bgElevated: '#173b2f',
      bgAccented: '#204d3e',
      border: '#1a3e32',
      borderMuted: '#234f40',
      borderAccented: '#2f6654'
    }
  },
  {
    id: 'lavender',
    label: 'Lavender',
    neutral: 'slate',
    light: {
      bg: '#f3f0ff',
      bgMuted: '#e6e0ff',
      bgElevated: '#dbd3fc',
      bgAccented: '#c7bbfa',
      border: '#d2c7fb',
      borderMuted: '#e4ddfe',
      borderAccented: '#b1a0f6'
    },
    dark: {
      bg: '#141026',
      bgMuted: '#1e1838',
      bgElevated: '#272047',
      bgAccented: '#342b5c',
      border: '#2b244c',
      borderMuted: '#362e5e',
      borderAccented: '#493e7a'
    }
  },
  {
    id: 'rose',
    label: 'Rose',
    neutral: 'stone',
    light: {
      bg: '#fff0f3',
      bgMuted: '#ffe0e7',
      bgElevated: '#ffd1dc',
      bgAccented: '#fdb9ca',
      border: '#f9cad5',
      borderMuted: '#ffe0e8',
      borderAccented: '#f29db2'
    },
    dark: {
      bg: '#211017',
      bgMuted: '#301822',
      bgElevated: '#3d1f2c',
      bgAccented: '#522a3b',
      border: '#422230',
      borderMuted: '#522b3c',
      borderAccented: '#6b394f'
    }
  },
  {
    id: 'sand',
    label: 'Sand',
    neutral: 'stone',
    light: {
      bg: '#fef6e4',
      bgMuted: '#faeacc',
      bgElevated: '#f5dfb8',
      bgAccented: '#edd09c',
      border: '#ecd4a7',
      borderMuted: '#f6e5c5',
      borderAccented: '#deb978'
    },
    dark: {
      bg: '#1f180e',
      bgMuted: '#2e2416',
      bgElevated: '#3b2f1d',
      bgAccented: '#4f3f27',
      border: '#3e321f',
      borderMuted: '#4f3f28',
      borderAccented: '#695436'
    }
  }
]

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/

export function isValidHexColor(value: string): boolean {
  return HEX_COLOR_RE.test(value)
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.slice(1)
  return [
    Number.parseInt(clean.slice(0, 2), 16),
    Number.parseInt(clean.slice(2, 4), 16),
    Number.parseInt(clean.slice(4, 6), 16)
  ]
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)))
  return `#${[clamp(r), clamp(g), clamp(b)].map(v => v.toString(16).padStart(2, '0')).join('')}`
}

function mixHex(baseHex: string, targetHex: string, targetWeight: number): string {
  const [r1, g1, b1] = hexToRgb(baseHex)
  const [r2, g2, b2] = hexToRgb(targetHex)
  const baseWeight = 1 - targetWeight
  return rgbToHex(
    r1 * baseWeight + r2 * targetWeight,
    g1 * baseWeight + g2 * targetWeight,
    b1 * baseWeight + b2 * targetWeight
  )
}

export function getRelativeLuminance(hex: string): number {
  const [rRaw, gRaw, bRaw] = hexToRgb(hex)
  const linearize = (channel: number): number => {
    const s = channel / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * linearize(rRaw) + 0.7152 * linearize(gRaw) + 0.0722 * linearize(bRaw)
}

export function isLightHexColor(hex: string): boolean {
  if (!isValidHexColor(hex)) return true
  return getRelativeLuminance(hex) > 0.35
}

function renderSurfaceVars(tokens: BackgroundSurfaceTokens): string {
  return [
    `--ui-bg: ${tokens.bg};`,
    `--ui-bg-muted: ${tokens.bgMuted};`,
    `--ui-bg-elevated: ${tokens.bgElevated};`,
    `--ui-bg-accented: ${tokens.bgAccented};`,
    `--ui-border: ${tokens.border};`,
    `--ui-border-muted: ${tokens.borderMuted};`,
    `--ui-border-accented: ${tokens.borderAccented};`
  ].join('\n  ')
}

const FORCED_DARK_BLACK_TOKENS: BackgroundSurfaceTokens = {
  bg: '#000000',
  bgMuted: '#0d0d0f',
  bgElevated: '#141417',
  bgAccented: '#1f1f24',
  border: '#27272a',
  borderMuted: '#1f1f24',
  borderAccented: '#3f3f46'
}

export function buildBackgroundThemeCss(
  backgroundValue: string,
  colorModePreference?: string
): string {
  if (!backgroundValue || backgroundValue === 'default') {
    if (colorModePreference === 'dark') {
      return `.dark {\n  ${renderSurfaceVars(FORCED_DARK_BLACK_TOKENS)}\n}`
    }
    if (colorModePreference === 'light') {
      return `:root, :host, .light {\n  --ui-bg: #ffffff;\n}`
    }
    return ''
  }

  const preset = availableBackgrounds.find(bg => bg.id === backgroundValue)
  if (preset) {
    return `:root, :host, .light {\n  ${renderSurfaceVars(preset.light)}\n}\n.dark {\n  ${renderSurfaceVars(preset.dark)}\n}`
  }

  if (isValidHexColor(backgroundValue)) {
    const normalized = backgroundValue.toLowerCase()
    const lightSurface = isLightHexColor(normalized)
    const mixTarget = lightSurface ? '#000000' : '#ffffff'

    const tokens: BackgroundSurfaceTokens = {
      bg: normalized,
      bgMuted: mixHex(normalized, mixTarget, lightSurface ? 0.05 : 0.07),
      bgElevated: mixHex(normalized, mixTarget, lightSurface ? 0.09 : 0.11),
      bgAccented: mixHex(normalized, mixTarget, lightSurface ? 0.14 : 0.18),
      border: mixHex(normalized, mixTarget, lightSurface ? 0.13 : 0.16),
      borderMuted: mixHex(normalized, mixTarget, lightSurface ? 0.08 : 0.12),
      borderAccented: mixHex(normalized, mixTarget, lightSurface ? 0.22 : 0.26)
    }

    const textVars = lightSurface
      ? [
          '--ui-text-dimmed: #71717a;',
          '--ui-text-muted: #52525b;',
          '--ui-text-toned: #3f3f46;',
          '--ui-text: #27272a;',
          '--ui-text-highlighted: #18181b;',
          '--ui-text-inverted: #ffffff;',
          '--ui-bg-inverted: #18181b;'
        ]
      : [
          '--ui-text-dimmed: #a1a1aa;',
          '--ui-text-muted: #d4d4d8;',
          '--ui-text-toned: #e4e4e7;',
          '--ui-text: #f4f4f5;',
          '--ui-text-highlighted: #ffffff;',
          '--ui-text-inverted: #18181b;',
          '--ui-bg-inverted: #ffffff;'
        ]

    return `:root, :host, .light, .dark {\n  ${renderSurfaceVars(tokens)}\n  ${textVars.join('\n  ')}\n}`
  }

  return ''
}

export function useThemeCustomizer() {
  const appConfig = useAppConfig()
  const colorMode = useColorMode()

  const colorCookie = useCookie<string>('portfolio-primary-color', {
    default: () => 'green',
    watch: 'shallow'
  })

  const backgroundCookie = useCookie<string>('portfolio-bg-color', {
    default: () => 'default',
    watch: 'shallow'
  })

  // Initialize primary from cookie on client and server
  if (colorCookie.value && appConfig.ui?.colors) {
    appConfig.ui.colors.primary = colorCookie.value
  }

  const backgroundState = useState<string>(
    'portfolio-bg-color',
    () => backgroundCookie.value || 'default'
  )

  function syncNeutralForBackground(value: string) {
    if (!appConfig.ui?.colors) return
    const preset = availableBackgrounds.find(bg => bg.id === value)
    appConfig.ui.colors.neutral = preset ? preset.neutral : 'zinc'
  }

  // Sync neutral color on initialization
  syncNeutralForBackground(backgroundState.value)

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

  const currentBackground = computed({
    get() {
      return backgroundState.value || backgroundCookie.value || 'default'
    },
    set(newBg: string) {
      const normalized = isValidHexColor(newBg)
        ? newBg.toLowerCase()
        : availableBackgrounds.some(bg => bg.id === newBg)
          ? newBg
          : 'default'

      backgroundState.value = normalized
      backgroundCookie.value = normalized
      syncNeutralForBackground(normalized)
    }
  })

  const isCustomBackground = computed(() => isValidHexColor(currentBackground.value))

  const currentBackgroundLabel = computed(() => {
    const preset = availableBackgrounds.find(bg => bg.id === currentBackground.value)
    if (preset) return preset.label
    if (isValidHexColor(currentBackground.value)) return currentBackground.value.toUpperCase()
    return 'Default'
  })

  const backgroundCss = computed(() =>
    buildBackgroundThemeCss(currentBackground.value, colorMode.preference)
  )

  function setPrimaryColor(colorId: string) {
    currentPrimary.value = colorId
  }

  function setBackgroundColor(backgroundIdOrHex: string) {
    currentBackground.value = backgroundIdOrHex
  }

  function resetBackgroundColor() {
    currentBackground.value = 'default'
  }

  function setMode(mode: 'light' | 'dark' | 'system') {
    colorMode.preference = mode
    resetBackgroundColor()
  }

  return {
    availablePalettes,
    availableBackgrounds,
    currentPrimary,
    currentBackground,
    currentBackgroundLabel,
    isCustomBackground,
    backgroundCss,
    setPrimaryColor,
    setBackgroundColor,
    resetBackgroundColor,
    colorMode,
    setMode
  }
}
