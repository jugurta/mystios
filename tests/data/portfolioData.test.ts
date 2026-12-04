import { describe, it, expect } from 'vitest'
import { profileData } from '~/data/profile'
import { projectsData } from '~/data/projects'
import { certificationsData } from '~/data/certifications'
import { experiencesData } from '~/data/experience'
import { skillsData } from '~/data/skills'
import { articlesData } from '~/data/articles'

describe('Portfolio Data Integrity', () => {
  describe('profileData', () => {
    it('contains all required profile fields with valid formats', () => {
      expect(profileData.name).toBeTruthy()
      expect(profileData.title).toBeTruthy()
      expect(profileData.subtitle).toBeTruthy()
      expect(profileData.company).toBeTruthy()
      expect(profileData.location).toBeTruthy()
      expect(profileData.avatar).toMatch(/^\/images\//)
      expect(profileData.yearsOfExperience).toBeGreaterThan(0)
      expect(profileData.quote).toBeTruthy()
      expect(profileData.funFact).toBeTruthy()

      // Email format
      expect(profileData.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)

      // Socials
      expect(profileData.socials.github).toMatch(/^https:\/\/github\.com\//)
      expect(profileData.socials.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\//)
      expect(profileData.socials.medium).toMatch(/^https:\/\/medium\.com\//)
    })
  })

  describe('projectsData', () => {
    it('contains valid project items with unique IDs', () => {
      expect(projectsData.length).toBeGreaterThan(0)

      const ids = projectsData.map(p => p.id)
      expect(new Set(ids).size).toBe(ids.length)

      const allowedCategories = ['enterprise', 'open-source', 'architecture']

      for (const project of projectsData) {
        expect(project.id).toBeTruthy()
        expect(project.title).toBeTruthy()
        expect(allowedCategories).toContain(project.category)
        expect(project.descriptionKey).toMatch(/^projects\./)
        expect(Array.isArray(project.technologies)).toBe(true)
        expect(project.technologies.length).toBeGreaterThan(0)
        expect(typeof project.featured).toBe('boolean')

        if (project.githubUrl) {
          expect(project.githubUrl).toMatch(/^https:\/\/github\.com\//)
        }
        if (project.liveUrl) {
          expect(project.liveUrl).toMatch(/^https?:\/\//)
        }
        if (project.image) {
          expect(project.image).toMatch(/^\/images\/projects\//)
        }
        if (project.architectureHighlightsKey) {
          expect(project.architectureHighlightsKey).toMatch(/^projects\./)
        }
      }
    })

    it('has at least one featured project', () => {
      const featured = projectsData.filter(p => p.featured)
      expect(featured.length).toBeGreaterThan(0)
    })
  })

  describe('certificationsData', () => {
    it('contains valid certifications with unique IDs and valid verification URLs', () => {
      expect(certificationsData.length).toBeGreaterThan(0)

      const ids = certificationsData.map(c => c.id)
      expect(new Set(ids).size).toBe(ids.length)

      const allowedCategories = ['cloud', 'devops', 'architecture', 'data']

      for (const cert of certificationsData) {
        expect(cert.id).toBeTruthy()
        expect(cert.title).toBeTruthy()
        expect(cert.issuer).toBeTruthy()
        expect(cert.badgeImage).toMatch(/^\/images\/certifications\//)
        expect(allowedCategories).toContain(cert.category)
        expect(cert.verificationUrl).toMatch(/^https:\/\/(www\.)?(credly\.com|credential\.net|apollographql\.com|graphacademy\.neo4j\.com)\//)
      }
    })
  })

  describe('experiencesData', () => {
    it('contains valid experiences with unique IDs and structured keys', () => {
      expect(experiencesData.length).toBeGreaterThan(0)

      const ids = experiencesData.map(e => e.id)
      expect(new Set(ids).size).toBe(ids.length)

      for (const exp of experiencesData) {
        expect(exp.id).toBeTruthy()
        expect(exp.roleKey).toMatch(/^exp\./)
        expect(exp.company).toBeTruthy()
        expect(exp.location).toBeTruthy()
        expect(exp.period).toBeTruthy()
        expect(exp.descriptionKey).toMatch(/^exp\./)
        expect(Array.isArray(exp.achievementsKeys)).toBe(true)
        expect(exp.achievementsKeys.length).toBeGreaterThan(0)
        for (const achKey of exp.achievementsKeys) {
          expect(achKey).toMatch(/^exp\./)
        }
        expect(Array.isArray(exp.technologies)).toBe(true)
        expect(exp.technologies.length).toBeGreaterThan(0)
      }
    })

    it('has exactly one active/current role which is Kiabi', () => {
      const currentRoles = experiencesData.filter(e => e.current)
      expect(currentRoles.length).toBe(1)
      expect(currentRoles[0].id).toBe('kiabi')
      expect(currentRoles[0].company).toContain('KIABI')
    })

    it('contains Kiabi, Decathlon, and Leroy Merlin experiences in chronological order', () => {
      const ids = experiencesData.map(e => e.id)
      expect(ids).toContain('kiabi')
      expect(ids).toContain('decathlon')
      expect(ids).toContain('leroymerlin')

      const kiabiIndex = ids.indexOf('kiabi')
      const decathlonIndex = ids.indexOf('decathlon')
      const leroyMerlinIndex = ids.indexOf('leroymerlin')
      const adeoIndex = ids.indexOf('adeo-jao')

      expect(kiabiIndex).toBeLessThan(decathlonIndex)
      expect(decathlonIndex).toBeLessThan(leroyMerlinIndex)
      expect(leroyMerlinIndex).toBeLessThan(adeoIndex)
    })
  })

  describe('skillsData', () => {
    it('contains categorized skill groups with valid icons and skills', () => {
      expect(skillsData.length).toBeGreaterThan(0)

      const ids = skillsData.map(s => s.id)
      expect(new Set(ids).size).toBe(ids.length)

      for (const group of skillsData) {
        expect(group.id).toBeTruthy()
        expect(group.titleKey).toMatch(/^skills\./)
        expect(group.icon).toMatch(/^i-lucide-/)
        expect(Array.isArray(group.skills)).toBe(true)
        expect(group.skills.length).toBeGreaterThan(0)

        for (const skill of group.skills) {
          expect(skill.name).toBeTruthy()
          expect(typeof skill.featured).toBe('boolean')
        }

        const featuredInGroup = group.skills.filter(s => s.featured)
        expect(featuredInGroup.length).toBeGreaterThan(0)
      }
    })
  })

  describe('articlesData', () => {
    it('contains published articles on Medium with valid URLs and tags', () => {
      expect(articlesData.length).toBeGreaterThan(0)

      const ids = articlesData.map(a => a.id)
      expect(new Set(ids).size).toBe(ids.length)

      for (const article of articlesData) {
        expect(article.id).toBeTruthy()
        expect(article.title).toBeTruthy()
        expect(article.descriptionKey).toMatch(/^articles\./)
        expect(article.platform).toBe('Medium')
        expect(article.url).toMatch(/^https:\/\/medium\.com\//)
        expect(article.date).toMatch(/^\d{4}$/)
        expect(Array.isArray(article.tags)).toBe(true)
        expect(article.tags.length).toBeGreaterThan(0)
      }
    })
  })
})
