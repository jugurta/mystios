import { describe, it, expect, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import AppFooter from '~/components/layout/AppFooter.vue'

describe('AppFooter component', () => {
  it('renders developer name, consulting brand, and current year in copyright', async () => {
    const wrapper = await mountSuspended(AppFooter)

    expect(wrapper.text()).toContain('Jugurtha AIT OUFELLA')
    expect(wrapper.text()).toContain('MYSTIOS')

    const currentYear = new Date().getFullYear().toString()
    expect(wrapper.text()).toContain(currentYear)
  })

  it('renders social links for GitHub, LinkedIn, and Medium', async () => {
    const wrapper = await mountSuspended(AppFooter)

    const githubLink = wrapper.find('a[href="https://github.com/jugurta"]')
    expect(githubLink.exists()).toBe(true)

    const linkedinLink = wrapper.find('a[href="https://www.linkedin.com/in/jugurtha-aitoufella/"]')
    expect(linkedinLink.exists()).toBe(true)

    const mediumLink = wrapper.find('a[href="https://medium.com/@jugurtha.aitoufella"]')
    expect(mediumLink.exists()).toBe(true)
  })

  it('scrolls to top when clicking the back to top button', async () => {
    const scrollToMock = vi.fn()
    window.scrollTo = scrollToMock

    const wrapper = await mountSuspended(AppFooter)

    const backToTopBtn = wrapper.find('button[aria-label="Back to top"]')
    expect(backToTopBtn.exists()).toBe(true)

    await backToTopBtn.trigger('click')

    expect(scrollToMock).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' })
  })
})
