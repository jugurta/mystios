import { describe, it, expect } from 'vitest'
import { usePortfolio } from '~/composables/usePortfolio'
import { profileData } from '~/data/profile'
import { experiencesData } from '~/data/experience'
import { projectsData } from '~/data/projects'
import { certificationsData } from '~/data/certifications'
import { articlesData } from '~/data/articles'
import { skillsData } from '~/data/skills'

describe('usePortfolio composable', () => {
  it('exposes all core portfolio data and methods', () => {
    const portfolio = usePortfolio()

    expect(portfolio.profile).toEqual(profileData)
    expect(portfolio.experiences).toEqual(experiencesData)
    expect(portfolio.projects).toEqual(projectsData)
    expect(portfolio.certifications).toEqual(certificationsData)
    expect(portfolio.articles).toEqual(articlesData)
    expect(portfolio.skillGroups).toEqual(skillsData)
    expect(typeof portfolio.getProjectsByCategory).toBe('function')
    expect(isRef(portfolio.featuredProjects)).toBe(true)
  })

  describe('featuredProjects', () => {
    it('returns only projects marked as featured', () => {
      const { featuredProjects } = usePortfolio()

      expect(featuredProjects.value.length).toBeGreaterThan(0)
      for (const project of featuredProjects.value) {
        expect(project.featured).toBe(true)
      }

      const expectedCount = projectsData.filter(p => p.featured).length
      expect(featuredProjects.value.length).toBe(expectedCount)
    })

    it('excludes non-featured projects', () => {
      const { featuredProjects, projects } = usePortfolio()
      const nonFeaturedIds = projects.filter(p => !p.featured).map(p => p.id)

      for (const id of nonFeaturedIds) {
        expect(featuredProjects.value.some(p => p.id === id)).toBe(false)
      }
    })
  })

  describe('getProjectsByCategory', () => {
    it('returns all projects when category is undefined or empty', () => {
      const { getProjectsByCategory, projects } = usePortfolio()

      expect(getProjectsByCategory()).toEqual(projects)
      expect(getProjectsByCategory(undefined)).toEqual(projects)
      expect(getProjectsByCategory('')).toEqual(projects)
    })

    it('returns all projects when category is "all"', () => {
      const { getProjectsByCategory, projects } = usePortfolio()

      expect(getProjectsByCategory('all')).toEqual(projects)
    })

    it('filters correctly for enterprise category', () => {
      const { getProjectsByCategory } = usePortfolio()
      const enterpriseProjects = getProjectsByCategory('enterprise')

      expect(enterpriseProjects.length).toBeGreaterThan(0)
      for (const project of enterpriseProjects) {
        expect(project.category).toBe('enterprise')
      }
    })

    it('filters correctly for open-source category', () => {
      const { projects, getProjectsByCategory } = usePortfolio()
      const openSourceProjects = getProjectsByCategory('open-source')

      expect(openSourceProjects.length).toBe(projects.filter(p => p.category === 'open-source').length)
      for (const project of openSourceProjects) {
        expect(project.category).toBe('open-source')
      }
    })

    it('filters correctly for architecture category', () => {
      const { getProjectsByCategory } = usePortfolio()
      const architectureProjects = getProjectsByCategory('architecture')

      expect(architectureProjects.length).toBeGreaterThan(0)
      for (const project of architectureProjects) {
        expect(project.category).toBe('architecture')
      }
    })

    it('returns an empty array when an unknown category is requested', () => {
      const { getProjectsByCategory } = usePortfolio()
      const result = getProjectsByCategory('non-existent-category')

      expect(result).toEqual([])
    })
  })
})
