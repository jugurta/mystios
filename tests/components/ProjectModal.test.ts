import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ProjectModal from '~/components/projects/ProjectModal.vue'
import type { ProjectItem } from '~/data/projects'

const mockProject: ProjectItem = {
  id: 'popi-test',
  title: 'POPI Integration Platform',
  category: 'enterprise',
  clientOrOrg: 'Adeo Productions',
  descriptionKey: 'projects.popi.desc',
  image: '/images/projects/popi.png',
  technologies: ['Java 17', 'Spring Boot 3', 'WebFlux', 'Redis'],
  githubUrl: 'https://github.com/jugurta/popi',
  liveUrl: 'https://popi.example.com',
  featured: true,
  architectureHighlightsKey: 'projects.popi.highlights'
}

const modalStubs = {
  UModal: {
    template: '<div class="u-modal-stub" v-if="open"><slot name="content" /><slot /></div>',
    props: ['open', 'title', 'description']
  }
}

describe('ProjectModal component', () => {
  it('does not render modal content when project is null', async () => {
    const wrapper = await mountSuspended(ProjectModal, {
      props: {
        project: null,
        open: false
      },
      global: {
        stubs: modalStubs
      }
    })

    expect(wrapper.text()).not.toContain('Tech Stack')
  })

  it('renders project details, description, and technologies when open with a project', async () => {
    const wrapper = await mountSuspended(ProjectModal, {
      props: {
        project: mockProject,
        open: true
      },
      global: {
        stubs: modalStubs
      }
    })

    expect(wrapper.text()).toContain('Overview')
    expect(wrapper.text()).toContain('Tech Stack')
    for (const tech of mockProject.technologies) {
      expect(wrapper.text()).toContain(tech)
    }

    const img = wrapper.find('img')
    expect(img.exists()).toBe(true)
    expect(img.attributes('src')).toBe('/images/projects/popi.png')
  })

  it('renders architectural highlights when provided on project', async () => {
    const wrapper = await mountSuspended(ProjectModal, {
      props: {
        project: mockProject,
        open: true
      },
      global: {
        stubs: modalStubs
      }
    })

    expect(wrapper.text()).toContain('Key Highlights')
  })

  it('emits "update:open" with false when Close button is clicked', async () => {
    const wrapper = await mountSuspended(ProjectModal, {
      props: {
        project: mockProject,
        open: true
      },
      global: {
        stubs: modalStubs
      }
    })

    const buttons = wrapper.findAll('button')
    const closeBtn = buttons.find(b => b.text().includes('Close'))
    expect(closeBtn).toBeDefined()

    await closeBtn?.trigger('click')

    const emitted = wrapper.emitted('update:open')
    expect(emitted).toBeDefined()
    expect(emitted?.[0]).toEqual([false])
  })
})
