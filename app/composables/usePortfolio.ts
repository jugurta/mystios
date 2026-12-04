import { profileData } from '~/data/profile'
import { experiencesData } from '~/data/experience'
import { projectsData } from '~/data/projects'
import { certificationsData } from '~/data/certifications'
import { articlesData } from '~/data/articles'
import { skillsData } from '~/data/skills'

export function usePortfolio() {
  const profile = profileData
  const experiences = experiencesData
  const projects = projectsData
  const certifications = certificationsData
  const articles = articlesData
  const skillGroups = skillsData

  const featuredProjects = computed(() => {
    return projects.filter(p => p.featured)
  })

  function getProjectsByCategory(category?: string) {
    if (!category || category === 'all') {
      return projects
    }
    return projects.filter(p => p.category === category)
  }

  return {
    profile,
    experiences,
    projects,
    featuredProjects,
    getProjectsByCategory,
    certifications,
    articles,
    skillGroups
  }
}
