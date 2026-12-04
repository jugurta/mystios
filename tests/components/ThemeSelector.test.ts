import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ThemeSelector from '~/components/layout/ThemeSelector.vue'
import { useThemeCustomizer } from '~/composables/useThemeCustomizer'

const dropdownStubs = {
  UDropdownMenu: {
    name: 'UDropdownMenu',
    template: '<div class="u-dropdown-stub"><slot /></div>',
    props: ['items']
  }
}

describe('ThemeSelector component', () => {
  it('renders theme trigger button with aria-label', async () => {
    const wrapper = await mountSuspended(ThemeSelector, {
      global: {
        stubs: dropdownStubs
      }
    })

    const button = wrapper.find('button')
    expect(button.exists()).toBe(true)
    expect(button.attributes('aria-label')).toBe('Theme')
  })

  it('binds dropdown items with light, dark, and system options that trigger setMode', async () => {
    const { colorMode, setMode } = useThemeCustomizer()

    const wrapper = await mountSuspended(ThemeSelector, {
      global: {
        stubs: dropdownStubs
      }
    })

    const dropdown = wrapper.findComponent({ name: 'UDropdownMenu' })
    expect(dropdown.exists()).toBe(true)

    const items = dropdown.props('items') as Array<Array<{ label: string; icon: string; onSelect: () => void }>>
    expect(items).toBeDefined()
    expect(items[0].length).toBe(3)

    const [lightOption, darkOption, systemOption] = items[0]
    expect(lightOption.label).toBe('Light')
    expect(darkOption.label).toBe('Dark')
    expect(systemOption.label).toBe('System')

    // Test onSelect callbacks
    lightOption.onSelect()
    expect(colorMode.preference).toBe('light')

    darkOption.onSelect()
    expect(colorMode.preference).toBe('dark')

    systemOption.onSelect()
    expect(colorMode.preference).toBe('system')
  })
})
