import { describe, it, expect, beforeEach } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ColorSelector from '~/components/layout/ColorSelector.vue'
import {
  availablePalettes,
  availableBackgrounds,
  useThemeCustomizer
} from '~/composables/useThemeCustomizer'

const popoverStubs = {
  UPopover: {
    template: '<div class="u-popover-stub"><slot /><slot name="content" /></div>'
  }
}

describe('ColorSelector component', () => {
  beforeEach(() => {
    const customizer = useThemeCustomizer()
    customizer.setPrimaryColor('green')
    customizer.resetBackgroundColor()
  })

  it('renders a button for every available accent palette and background preset', async () => {
    const wrapper = await mountSuspended(ColorSelector, {
      global: {
        stubs: popoverStubs
      }
    })

    const accentButtons = wrapper.findAll('[data-testid="accent-swatch"]')
    expect(accentButtons.length).toBe(availablePalettes.length)

    for (const palette of availablePalettes) {
      const button = wrapper.find(`button[aria-label="${palette.label}"]`)
      expect(button.exists()).toBe(true)
    }

    const backgroundButtons = wrapper.findAll('[data-testid="background-swatch"]')
    expect(backgroundButtons.length).toBe(availableBackgrounds.length)

    for (const bg of availableBackgrounds) {
      const button = wrapper.find(`button[data-background-id="${bg.id}"]`)
      expect(button.exists()).toBe(true)
    }
  })

  it('displays the current primary and background names', async () => {
    const wrapper = await mountSuspended(ColorSelector, {
      global: {
        stubs: popoverStubs
      }
    })

    expect(wrapper.text()).toContain('green')
    expect(wrapper.text()).toContain('Default')
  })

  it('updates the primary color when clicking an accent palette button', async () => {
    const customizer = useThemeCustomizer()

    const wrapper = await mountSuspended(ColorSelector, {
      global: {
        stubs: popoverStubs
      }
    })

    const indigoButton = wrapper.find('button[aria-label="Indigo"]')
    expect(indigoButton.exists()).toBe(true)

    await indigoButton.trigger('click')

    expect(customizer.currentPrimary.value).toBe('indigo')
    expect(wrapper.text()).toContain('indigo')
  })

  it('updates the background color when clicking a background preset and allows resetting', async () => {
    const customizer = useThemeCustomizer()

    const wrapper = await mountSuspended(ColorSelector, {
      global: {
        stubs: popoverStubs
      }
    })

    // Reset button is hidden while on default
    expect(wrapper.find('[data-testid="reset-bg-button"]').exists()).toBe(false)

    const oceanButton = wrapper.find('button[data-background-id="ocean"]')
    expect(oceanButton.exists()).toBe(true)

    await oceanButton.trigger('click')

    expect(customizer.currentBackground.value).toBe('ocean')
    expect(wrapper.text()).toContain('Ocean')

    const resetButton = wrapper.find('[data-testid="reset-bg-button"]')
    expect(resetButton.exists()).toBe(true)

    await resetButton.trigger('click')

    expect(customizer.currentBackground.value).toBe('default')
    expect(wrapper.text()).toContain('Default')
  })

  it('supports picking a custom hex background color', async () => {
    const customizer = useThemeCustomizer()

    const wrapper = await mountSuspended(ColorSelector, {
      global: {
        stubs: popoverStubs
      }
    })

    const customInput = wrapper.find('[data-testid="custom-bg-input"]')
    expect(customInput.exists()).toBe(true)

    await customInput.setValue('#1e293b')

    expect(customizer.currentBackground.value).toBe('#1e293b')
    expect(customizer.isCustomBackground.value).toBe(true)
    expect(wrapper.text()).toContain('#1E293B')
  })
})
