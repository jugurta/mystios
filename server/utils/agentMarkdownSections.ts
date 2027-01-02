import { profileData } from '../../app/data/profile'
import { companyServicesData } from '../../app/data/company'
import { projectsData } from '../../app/data/projects'
import { experiencesData } from '../../app/data/experience'
import { skillsData } from '../../app/data/skills'
import { certificationsData } from '../../app/data/certifications'
import { articlesData } from '../../app/data/articles'
import type { AgentLocale } from './agentMarkdown'

const PAPPERS_URL = 'https://www.pappers.fr/entreprise/mystios-999336241'

export function renderHeader(locale: AgentLocale, t: (key: string) => string): string[] {
  return [
    `# ${profileData.name}`,
    '',
    `> ${profileData.subtitle}`,
    '',
    locale === 'fr'
      ? `${profileData.title}, basé à ${profileData.location}. Fondateur de ${profileData.company} (SARL).`
      : `${profileData.title}, based in ${profileData.location}. Founder of ${profileData.company} (SARL).`,
    '',
    `- **${t('legal.publisher.email_label')}:** [${profileData.email}](mailto:${profileData.email})`,
    `- **GitHub:** ${profileData.socials.github}`,
    `- **LinkedIn:** ${profileData.socials.linkedin}`,
    `- **Medium:** ${profileData.socials.medium}`
  ]
}

export function renderAboutSection(locale: AgentLocale, t: (key: string) => string): string {
  return [
    ...renderHeader(locale, t),
    '',
    locale === 'fr' ? '## À propos' : '## About',
    '',
    locale === 'fr'
      ? `Avec ${profileData.yearsOfExperience}+ ans d'expérience, j'accompagne les équipes dans la conception de systèmes distribués, réactifs et cloud-native (Java, Spring Boot 3, Spring WebFlux, Kafka, GCP, Terraform, Kubernetes).`
      : `With ${profileData.yearsOfExperience}+ years of experience, I help teams design and ship distributed, reactive, and cloud-native systems (Java, Spring Boot 3, Spring WebFlux, Kafka, GCP, Terraform, Kubernetes).`,
    '',
    locale === 'fr' ? `- **Devise :** ${profileData.quote}` : `- **Motto:** ${profileData.quote}`,
    locale === 'fr' ? `- **Fun fact :** ${profileData.funFact}` : `- **Fun fact:** ${profileData.funFact}`
  ].join('\n')
}

export function renderServicesSection(locale: AgentLocale, t: (key: string) => string): string {
  const lines: string[] = [
    locale === 'fr' ? '# Services MYSTIOS' : '# MYSTIOS Company Services',
    '',
    t('services.subtitle'),
    ''
  ]

  for (const service of companyServicesData) {
    lines.push(`## ${t(service.titleKey)}`)
    lines.push('', t(service.shortDescKey), '')
    lines.push(...service.deliverablesKeys.map(k => `- ${t(k)}`))
    lines.push('', `**Stack:** ${service.stack.join(', ')}`, '')
  }

  return lines.join('\n').trimEnd()
}

export function renderExperienceSection(locale: AgentLocale, t: (key: string) => string): string {
  const lines: string[] = [
    locale === 'fr' ? '# Expérience professionnelle' : '# Professional Experience',
    ''
  ]

  for (const exp of experiencesData) {
    lines.push(`## ${t(exp.roleKey)} — ${exp.company}`)
    lines.push(`- **${locale === 'fr' ? 'Période' : 'Period'}:** ${exp.period}${exp.current ? (locale === 'fr' ? ' (actuel)' : ' (current)') : ''}`)
    lines.push(`- **${locale === 'fr' ? 'Lieu' : 'Location'}:** ${exp.location}`)
    lines.push('', t(exp.descriptionKey))
    if (exp.achievementsKeys.length) {
      lines.push('', ...exp.achievementsKeys.map(k => `- ${t(k)}`))
    }
    if (exp.technologies.length) {
      lines.push('', `**Stack:** ${exp.technologies.join(', ')}`)
    }
    lines.push('')
  }

  return lines.join('\n').trimEnd()
}

export function renderProjectsSection(locale: AgentLocale, t: (key: string) => string): string {
  const lines: string[] = [
    locale === 'fr' ? '# Projets sélectionnés' : '# Selected Projects',
    ''
  ]

  for (const project of projectsData) {
    const category = t(`projects.categories.${project.category}`)
    lines.push(`## ${project.title}`)
    lines.push(`- **${locale === 'fr' ? 'Catégorie' : 'Category'}:** ${category}${project.clientOrOrg ? ` · ${project.clientOrOrg}` : ''}`)
    if (project.githubUrl) lines.push(`- **GitHub:** ${project.githubUrl}`)
    if (project.liveUrl) lines.push(`- **Live:** ${project.liveUrl}`)
    lines.push('', t(project.descriptionKey))
    if (project.architectureHighlightsKey) {
      lines.push('', `**${t('projects.highlights_label')}:** ${t(project.architectureHighlightsKey)}`)
    }
    if (project.technologies.length) {
      lines.push('', `**Stack:** ${project.technologies.join(', ')}`)
    }
    lines.push('')
  }

  return lines.join('\n').trimEnd()
}

export function renderSkillsSection(locale: AgentLocale, t: (key: string) => string): string {
  const lines: string[] = [
    locale === 'fr' ? '# Compétences techniques' : '# Technical Skills',
    ''
  ]

  for (const group of skillsData) {
    lines.push(`## ${t(group.titleKey)}`)
    lines.push(group.skills.map(s => (s.featured ? `**${s.name}**` : s.name)).join(', '), '')
  }

  lines.push(locale === 'fr' ? '## Certifications' : '## Certifications', '')
  for (const cert of certificationsData) {
    const datePart = cert.issueDate ? ` (${cert.issueDate})` : ''
    lines.push(`- [${cert.title}](${cert.verificationUrl}) — ${cert.issuer}${datePart}`)
  }

  return lines.join('\n')
}

export function renderArticlesSection(locale: AgentLocale, t: (key: string) => string): string {
  const lines: string[] = [
    locale === 'fr' ? '# Articles & publications' : '# Articles & Publications',
    ''
  ]

  for (const article of articlesData) {
    lines.push(`- [${article.title}](${article.url}) (${article.platform}, ${article.date}) — ${t(article.descriptionKey)}`)
  }

  return lines.join('\n')
}

export function renderLegalSection(t: (key: string) => string): string {
  return [
    `# ${t('legal.title')}`,
    '',
    t('legal.subtitle'),
    '',
    `## ${t('legal.publisher.title')}`,
    `- **${t('legal.publisher.company_label')}:** ${profileData.company}`,
    `- **${t('legal.publisher.legal_form_label')}:** ${t('legal.publisher.legal_form_value')}`,
    `- **${t('legal.publisher.address_label')}:** 14 Rue de Bausset, 75015 Paris, France`,
    `- **${t('legal.publisher.siren_label')}:** 999 336 241`,
    `- **${t('legal.publisher.siret_label')}:** 999 336 241 00016`,
    `- **${t('legal.publisher.rcs_label')}:** Paris`,
    `- **${t('legal.publisher.ape_label')}:** ${t('legal.publisher.ape_value')}`,
    `- **${t('legal.publisher.vat_label')}:** FR53 999 336 241`,
    `- **${t('legal.publisher.director_label')}:** ${t('legal.publisher.director_value')}`,
    `- **${t('legal.publisher.email_label')}:** ${profileData.email}`,
    `- **Pappers:** ${PAPPERS_URL}`,
    '',
    `## ${t('legal.hosting.title')}`,
    `- **${t('legal.hosting.provider_label')}:** Vercel Inc.`,
    `- **${t('legal.hosting.address_label')}:** 440 N Barranca Ave #4133, Covina, CA 91723, USA`,
    `- **${t('legal.hosting.website_label')}:** https://vercel.com`,
    '',
    `## ${t('legal.intellectual_property.title')}`,
    t('legal.intellectual_property.body'),
    '',
    `## ${t('legal.privacy.title')}`,
    t('legal.privacy.body'),
    '',
    `## ${t('legal.liability.title')}`,
    t('legal.liability.body')
  ].join('\n')
}
