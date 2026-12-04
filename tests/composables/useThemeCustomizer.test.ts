import { describe, it, expect, beforeEach } from 'vitest'
import { useThemeCustomizer, availablePalettes } from '~/composables/useThemeCustomizer'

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

  describe('theme customization methods', () => {
    let customizer: ReturnType<typeof useThemeCustomizer>

    beforeEach(() => {
      customizer = useThemeCustomizer()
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

    it('updates colorMode preference when setMode is called', () => {
      customizer.setMode('dark')
      expect(customizer.colorMode.preference).toBe('dark')

      customizer.setMode('light')
      expect(customizer.colorMode.preference).toBe('light')

      customizer.setMode('system')
      expect(customizer.colorMode.preference).toBe('system')
    })
  })
})
