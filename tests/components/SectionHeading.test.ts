import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import SectionHeading from '~/components/common/SectionHeading.vue'

describe('SectionHeading component', () => {
  it('renders title with default left alignment and without optional badge/subtitle', async () => {
    const wrapper = await mountSuspended(SectionHeading, {
      props: {
        title: 'Backend Architecture'
      }
    })

    const heading = wrapper.find('h2')
    expect(heading.exists()).toBe(true)
    expect(heading.text()).toBe('Backend Architecture')

    // Badge and subtitle should not be rendered
    expect(wrapper.find('p').exists()).toBe(false)
    expect(wrapper.text()).not.toContain('badge')

    // Root div should not have center alignment
    const root = wrapper.find('div')
    expect(root.classes()).not.toContain('text-center')
  })

  it('renders optional badge and subtitle when provided', async () => {
    const wrapper = await mountSuspended(SectionHeading, {
      props: {
        title: 'Work Experience',
        badge: 'Career Path',
        subtitle: 'Over 8 years of engineering production systems'
      }
    })

    expect(wrapper.find('h2').text()).toBe('Work Experience')
    expect(wrapper.text()).toContain('Career Path')

    const subtitle = wrapper.find('p')
    expect(subtitle.exists()).toBe(true)
    expect(subtitle.text()).toBe('Over 8 years of engineering production systems')
  })

  it('applies centered alignment classes when align="center"', async () => {
    const wrapper = await mountSuspended(SectionHeading, {
      props: {
        title: 'Centered Section',
        badge: 'Overview',
        align: 'center'
      }
    })

    const root = wrapper.find('div')
    expect(root.classes()).toContain('text-center')
    expect(root.classes()).toContain('mx-auto')

    // Badge container should have justify-center class
    const badgeContainer = wrapper.find('.inline-flex')
    expect(badgeContainer.exists()).toBe(true)
    expect(badgeContainer.classes()).toContain('justify-center')
  })
})
