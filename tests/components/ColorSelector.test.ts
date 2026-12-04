import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ColorSelector from '~/components/layout/ColorSelector.vue'
import { availablePalettes, useThemeCustomizer } from '~/composables/useThemeCustomizer'

const popoverStubs = {
  UPopover: {
    template: '<div class="u-popover-stub"><slot /><slot name="content" /></div>'
  }
}

describe('ColorSelector component', () => {
  it('renders a button for every available palette option', async () => {
    const wrapper = await mountSuspended(ColorSelector, {
      global: {
        stubs: popoverStubs
      }
    })

    const paletteButtons = wrapper.findAll('button[title]')
    expect(paletteButtons.length).toBe(availablePalettes.length)

    for (const palette of availablePalettes) {
      const button = wrapper.find(`button[aria-label="${palette.label}"]`)
      expect(button.exists()).toBe(true)
    }
  })

  it('displays the current primary color name', async () => {
    const { setPrimaryColor } = useThemeCustomizer()
    setPrimaryColor('green')

    const wrapper = await mountSuspended(ColorSelector, {
      global: {
        stubs: popoverStubs
      }
    })

    expect(wrapper.text()).toContain('green')
  })

  it('updates the primary color when clicking a palette button', async () => {
    const customizer = useThemeCustomizer()
    customizer.setPrimaryColor('green')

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

    // Reset back to green
    customizer.setPrimaryColor('green')
  })
})
