import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ProjectCard from '~/components/projects/ProjectCard.vue'
import type { ProjectItem } from '~/data/projects'

const mockEnterpriseProject: ProjectItem = {
  id: 'test-enterprise',
  title: 'Cloud Billing Reactive Core',
  category: 'enterprise',
  clientOrOrg: 'Finance Corp',
  descriptionKey: 'projects.popi.desc',
  image: '/images/projects/popi.png',
  technologies: ['Java 21', 'Spring Boot 3', 'WebFlux', 'Kafka'],
  githubUrl: 'https://github.com/jugurta/test-repo',
  liveUrl: 'https://financecorp.example.com',
  featured: true,
  architectureHighlightsKey: 'projects.popi.highlights'
}

const mockOpenSourceProject: ProjectItem = {
  id: 'test-oss',
  title: 'Reactive Hexagonal Starter',
  category: 'open-source',
  descriptionKey: 'projects.sequoya.desc',
  technologies: ['Java 17', 'Docker'],
  githubUrl: 'https://github.com/jugurta/reactive-starter',
  featured: false
}

describe('ProjectCard component', () => {
  it('renders title, client organization, and category badge', async () => {
    const wrapper = await mountSuspended(ProjectCard, {
      props: {
        project: mockEnterpriseProject
      }
    })

    expect(wrapper.find('h3').text()).toBe('Cloud Billing Reactive Core')
    expect(wrapper.text()).toContain('Finance Corp')
    expect(wrapper.text()).toContain('Enterprise')
  })

  it('renders technology badges for each tech in the stack', async () => {
    const wrapper = await mountSuspended(ProjectCard, {
      props: {
        project: mockEnterpriseProject
      }
    })

    for (const tech of mockEnterpriseProject.technologies) {
      expect(wrapper.text()).toContain(tech)
    }
  })

  it('renders animated visual with project title as accessible label', async () => {
    const wrapper = await mountSuspended(ProjectCard, {
      props: {
        project: mockEnterpriseProject
      }
    })

    const visual = wrapper.find('[data-testid="project-visual"]')
    expect(visual.exists()).toBe(true)
    expect(visual.attributes('role')).toBe('img')
    expect(visual.attributes('aria-label')).toBe('Cloud Billing Reactive Core')
  })

  it('renders Open Source fallback label when clientOrOrg is not provided', async () => {
    const wrapper = await mountSuspended(ProjectCard, {
      props: {
        project: mockOpenSourceProject
      }
    })

    expect(wrapper.find('[data-testid="project-visual"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('Open Source')
  })

  it('renders architecture highlights when key is provided', async () => {
    const wrapperWithHighlights = await mountSuspended(ProjectCard, {
      props: {
        project: mockEnterpriseProject
      }
    })
    const wrapperWithoutHighlights = await mountSuspended(ProjectCard, {
      props: {
        project: mockOpenSourceProject
      }
    })

    expect(wrapperWithHighlights.text()).toContain('Key Highlights')
    expect(wrapperWithoutHighlights.text()).not.toContain('Key Highlights')
  })

  it('renders GitHub and Live action buttons conditionally', async () => {
    const fullWrapper = await mountSuspended(ProjectCard, {
      props: {
        project: mockEnterpriseProject
      }
    })
    const ossWrapper = await mountSuspended(ProjectCard, {
      props: {
        project: mockOpenSourceProject
      }
    })

    // Both have GitHub
    expect(fullWrapper.find('a[href="https://github.com/jugurta/test-repo"]').exists()).toBe(true)
    expect(ossWrapper.find('a[href="https://github.com/jugurta/reactive-starter"]').exists()).toBe(true)

    // Only full has Live Url
    expect(fullWrapper.find('a[href="https://financecorp.example.com"]').exists()).toBe(true)
    expect(ossWrapper.find('a[href="https://financecorp.example.com"]').exists()).toBe(false)
  })

  it('emits "select" event with the project when Details button is clicked', async () => {
    const wrapper = await mountSuspended(ProjectCard, {
      props: {
        project: mockEnterpriseProject
      }
    })

    // Find Details button
    const buttons = wrapper.findAll('button')
    const detailsButton = buttons.find(b => b.text().includes('Details'))
    expect(detailsButton?.exists()).toBe(true)

    await detailsButton?.trigger('click')

    const emitted = wrapper.emitted('select')
    expect(emitted).toBeDefined()
    expect(emitted?.[0]).toEqual([mockEnterpriseProject])
  })
})
