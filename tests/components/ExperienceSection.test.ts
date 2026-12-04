import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ExperienceSection from '~/components/home/ExperienceSection.vue'

describe('ExperienceSection component', () => {
  it('renders all experiences with Kiabi marked as Current', async () => {
    const wrapper = await mountSuspended(ExperienceSection)

    expect(wrapper.find('#experience').exists()).toBe(true)

    // Check for company names
    expect(wrapper.text()).toContain('KIABI · via MYSTIOS')
    expect(wrapper.text()).toContain('Decathlon · via MYSTIOS')
    expect(wrapper.text()).toContain('Leroy Merlin · via MYSTIOS')
    expect(wrapper.text()).toContain('Adeo (Adeo Productions / Adeo Services) · via SII & Unis')
    expect(wrapper.text()).toContain('SpikeeLabs')

    // Current badge on Kiabi
    expect(wrapper.text()).toContain('Current')

    // Technologies check
    expect(wrapper.text()).toContain('React')
    expect(wrapper.text()).toContain('Apache Kafka')
    expect(wrapper.text()).toContain('Kafka Connect')
    expect(wrapper.text()).toContain('ArchUnit')
  })
})
