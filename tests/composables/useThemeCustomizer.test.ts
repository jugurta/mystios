import { describe, it, expect, beforeEach } from 'vitest'
import {
  useThemeCustomizer,
  availablePalettes,
  availableBackgrounds,
  buildBackgroundThemeCss,
  isLightHexColor,
  isValidHexColor
} from '~/composables/useThemeCustomizer'

describe('useThemeCustomizer composable', () => {
  describe('availablePalettes', () => {
    it('contains a valid set of color palettes', () => {
      expect(availablePalettes.length).toBeGreaterThanOrEqual(10)

      const ids = availablePalettes.map(p => p.id)
      const uniqueIds = new Set(ids)
      expect(uniqueIds.size).toBe(ids.length)

      for (const palette of availablePalettes) {
        expect(palette.id).toBeTruthy()
        expect(palette.label).toBeTruthy()
        expect(palette.hex).toMatch(/^#[0-9a-fA-F]{6}$/)
      }
    })

    it('includes "green" as the base default palette', () => {
      const green = availablePalettes.find(p => p.id === 'green')
      expect(green).toBeDefined()
      expect(green?.hex).toBe('#22c55e')
    })
  })

  describe('availableBackgrounds', () => {
    it('contains a valid set of background presets with light and dark surface tokens', () => {
      expect(availableBackgrounds.length).toBeGreaterThanOrEqual(8)

      const ids = availableBackgrounds.map(bg => bg.id)
      expect(new Set(ids).size).toBe(ids.length)
      expect(ids).toContain('default')

      for (const bg of availableBackgrounds) {
        expect(bg.id).toBeTruthy()
        expect(bg.label).toBeTruthy()
        for (const mode of [bg.light, bg.dark]) {
          expect(mode.bg).toMatch(/^#[0-9a-fA-F]{6}$/)
          expect(mode.bgMuted).toMatch(/^#[0-9a-fA-F]{6}$/)
          expect(mode.bgElevated).toMatch(/^#[0-9a-fA-F]{6}$/)
          expect(mode.bgAccented).toMatch(/^#[0-9a-fA-F]{6}$/)
          expect(mode.border).toMatch(/^#[0-9a-fA-F]{6}$/)
          expect(mode.borderMuted).toMatch(/^#[0-9a-fA-F]{6}$/)
          expect(mode.borderAccented).toMatch(/^#[0-9a-fA-F]{6}$/)
        }
      }
    })
  })

  describe('background CSS generation helpers', () => {
    it('validates 6-digit hex color strings', () => {
      expect(isValidHexColor('#ffffff')).toBe(true)
      expect(isValidHexColor('#0F172A')).toBe(true)
      expect(isValidHexColor('#fff')).toBe(false)
      expect(isValidHexColor('ocean')).toBe(false)
    })

    it('detects light vs dark hex colors accurately', () => {
      expect(isLightHexColor('#ffffff')).toBe(true)
      expect(isLightHexColor('#eef7ff')).toBe(true)
      expect(isLightHexColor('#081c2e')).toBe(false)
      expect(isLightHexColor('#18181b')).toBe(false)
    })

    it('returns empty CSS for system default or invalid values', () => {
      expect(buildBackgroundThemeCss('default')).toBe('')
      expect(buildBackgroundThemeCss('default', 'system')).toBe('')
      expect(buildBackgroundThemeCss('')).toBe('')
      expect(buildBackgroundThemeCss('not-a-valid-theme')).toBe('')
    })

    it('generates white CSS for light mode and black CSS for dark mode when on default', () => {
      const lightCss = buildBackgroundThemeCss('default', 'light')
      expect(lightCss).toContain(':root, :host, .light')
      expect(lightCss).toContain('--ui-bg: #ffffff;')

      const darkCss = buildBackgroundThemeCss('default', 'dark')
      expect(darkCss).toContain('.dark')
      expect(darkCss).toContain('--ui-bg: #000000;')
    })

    it('generates both light and dark token CSS for curated presets', () => {
      const css = buildBackgroundThemeCss('ocean')
      expect(css).toContain(':root, :host, .light')
      expect(css).toContain('.dark')
      expect(css).toContain('--ui-bg: #eef7ff;')
      expect(css).toContain('--ui-bg: #081c2e;')
    })

    it('generates contrast-safe CSS variables for custom light and dark hex colors', () => {
      const darkCss = buildBackgroundThemeCss('#102030')
      expect(darkCss).toContain('--ui-bg: #102030;')
      expect(darkCss).toContain('--ui-text-highlighted: #ffffff;')

      const lightCss = buildBackgroundThemeCss('#f4f8ff')
      expect(lightCss).toContain('--ui-bg: #f4f8ff;')
      expect(lightCss).toContain('--ui-text-highlighted: #18181b;')
    })
  })

  describe('theme customization methods', () => {
    let customizer: ReturnType<typeof useThemeCustomizer>

    beforeEach(() => {
      customizer = useThemeCustomizer()
      customizer.setPrimaryColor('green')
      customizer.setMode('system')
    })

    it('returns the current primary color reactive reference', () => {
      expect(customizer.currentPrimary.value).toBeDefined()
      expect(typeof customizer.currentPrimary.value).toBe('string')
    })

    it('allows changing the primary color via setPrimaryColor', () => {
      customizer.setPrimaryColor('blue')
      expect(customizer.currentPrimary.value).toBe('blue')

      customizer.setPrimaryColor('violet')
      expect(customizer.currentPrimary.value).toBe('violet')

      // Reset to green
      customizer.setPrimaryColor('green')
      expect(customizer.currentPrimary.value).toBe('green')
    })

    it('allows changing primary color directly by assigning to currentPrimary ref', () => {
      customizer.currentPrimary.value = 'amber'
      expect(customizer.currentPrimary.value).toBe('amber')

      customizer.setPrimaryColor('green')
    })

    it('allows changing background color to a preset, custom hex, and resetting to default', () => {
      expect(customizer.currentBackground.value).toBe('default')
      expect(customizer.currentBackgroundLabel.value).toBe('Default')
      expect(customizer.isCustomBackground.value).toBe(false)
      expect(customizer.backgroundCss.value).toBe('')

      customizer.setBackgroundColor('ocean')
      expect(customizer.currentBackground.value).toBe('ocean')
      expect(customizer.currentBackgroundLabel.value).toBe('Ocean')
      expect(customizer.isCustomBackground.value).toBe(false)
      expect(customizer.backgroundCss.value).toContain('--ui-bg: #eef7ff;')

      customizer.setBackgroundColor('#1E293B')
      expect(customizer.currentBackground.value).toBe('#1e293b')
      expect(customizer.currentBackgroundLabel.value).toBe('#1E293B')
      expect(customizer.isCustomBackground.value).toBe(true)
      expect(customizer.backgroundCss.value).toContain('--ui-bg: #1e293b;')

      customizer.resetBackgroundColor()
      expect(customizer.currentBackground.value).toBe('default')
      expect(customizer.backgroundCss.value).toBe('')
    })

    it('falls back safely to default when given an invalid background value', () => {
      customizer.setBackgroundColor('ocean')
      customizer.setBackgroundColor('invalid-color-value')
      expect(customizer.currentBackground.value).toBe('default')
    })

    it('updates colorMode preference and forcefully resets background to white, black, or system default', () => {
      customizer.setBackgroundColor('ocean')
      expect(customizer.currentBackground.value).toBe('ocean')

      customizer.setMode('light')
      expect(customizer.colorMode.preference).toBe('light')
      expect(customizer.currentBackground.value).toBe('default')
      expect(customizer.backgroundCss.value).toContain('--ui-bg: #ffffff;')

      customizer.setBackgroundColor('#224466')
      expect(customizer.currentBackground.value).toBe('#224466')

      customizer.setMode('dark')
      expect(customizer.colorMode.preference).toBe('dark')
      expect(customizer.currentBackground.value).toBe('default')
      expect(customizer.backgroundCss.value).toContain('--ui-bg: #000000;')

      customizer.setBackgroundColor('cream')
      expect(customizer.currentBackground.value).toBe('cream')

      customizer.setMode('system')
      expect(customizer.colorMode.preference).toBe('system')
      expect(customizer.currentBackground.value).toBe('default')
      expect(customizer.backgroundCss.value).toBe('')
    })
  })
})
