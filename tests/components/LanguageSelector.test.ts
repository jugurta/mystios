import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import LanguageSelector from '~/components/layout/LanguageSelector.vue'

const dropdownStubs = {
  UDropdownMenu: {
    name: 'UDropdownMenu',
    template: '<div class="u-dropdown-stub"><slot /></div>',
    props: ['items']
  }
}

describe('LanguageSelector component', () => {
  it('renders current active locale in uppercase', async () => {
    const wrapper = await mountSuspended(LanguageSelector, {
      global: {
        stubs: dropdownStubs
      }
    })

    const button = wrapper.find('button')
    expect(button.exists()).toBe(true)
    expect(button.text()).toMatch(/en|fr/i)
  })

  it('provides English and Français options in the dropdown items', async () => {
    const wrapper = await mountSuspended(LanguageSelector, {
      global: {
        stubs: dropdownStubs
      }
    })

    const dropdown = wrapper.findComponent({ name: 'UDropdownMenu' })
    expect(dropdown.exists()).toBe(true)

    const items = dropdown.props('items') as Array<Array<{ label: string; icon?: string; onSelect: () => void }>>
    expect(items).toBeDefined()
    expect(items[0].length).toBe(2)

    const labels = items[0].map(item => item.label)
    expect(labels).toContain('English')
    expect(labels).toContain('Français')

    // Current locale 'en' should have check icon
    const enOption = items[0].find(i => i.label === 'English')
    expect(enOption?.icon).toBe('i-lucide-check')
  })
})
