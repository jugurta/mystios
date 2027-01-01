import en from '../../i18n/locales/en.json'
import fr from '../../i18n/locales/fr.json'
import { profileData } from '../../app/data/profile'
import { projectsData } from '../../app/data/projects'
import { experiencesData } from '../../app/data/experience'
import { skillsData } from '../../app/data/skills'
import { certificationsData } from '../../app/data/certifications'
import { articlesData } from '../../app/data/articles'

export type AgentLocale = 'en' | 'fr'

const SITE_URL = 'https://mystios.vercel.app'
const PAPPERS_URL = 'https://www.pappers.fr/entreprise/mystios-999336241'

const locales: Record<AgentLocale, Record<string, any>> = { en, fr }

export function parseAgentLocale(value?: unknown): AgentLocale {
  return value === 'fr' ? 'fr' : 'en'
}

export function resolveTranslation(locale: AgentLocale, key: string): string {
  const parts = key.split('.')
  let current: any = locales[locale]
  for (const part of parts) {
    if (current === null || current === undefined || typeof current !== 'object') {
      return key
    }
    current = current[part]
  }
  return typeof current === 'string' ? current : key
}

function renderHeader(locale: AgentLocale): string[] {
  const t = (key: string) => resolveTranslation(locale, key)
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

function renderAboutSection(locale: AgentLocale): string {
  const lines = [
    ...renderHeader(locale),
    '',
    locale === 'fr' ? '## À propos' : '## About',
    '',
    locale === 'fr'
      ? `Avec ${profileData.yearsOfExperience}+ ans d'expérience, j'accompagne les équipes dans la conception de systèmes distribués, réactifs et cloud-native (Java, Spring Boot 3, Spring WebFlux, Kafka, GCP, Terraform, Kubernetes).`
      : `With ${profileData.yearsOfExperience}+ years of experience, I help teams design and ship distributed, reactive, and cloud-native systems (Java, Spring Boot 3, Spring WebFlux, Kafka, GCP, Terraform, Kubernetes).`,
    '',
    locale === 'fr' ? `- **Devise :** ${profileData.quote}` : `- **Motto:** ${profileData.quote}`,
    locale === 'fr' ? `- **Fun fact :** ${profileData.funFact}` : `- **Fun fact:** ${profileData.funFact}`
  ]
  return lines.join('\n')
}

function renderExperienceSection(locale: AgentLocale): string {
  const t = (key: string) => resolveTranslation(locale, key)
  const lines: string[] = [
    locale === 'fr' ? '# Expérience professionnelle' : '# Professional Experience',
    ''
  ]

  for (const exp of experiencesData) {
    lines.push(`## ${t(exp.roleKey)} — ${exp.company}`)
    lines.push(`- **${locale === 'fr' ? 'Période' : 'Period'}:** ${exp.period}${exp.current ? (locale === 'fr' ? ' (actuel)' : ' (current)') : ''}`)
    lines.push(`- **${locale === 'fr' ? 'Lieu' : 'Location'}:** ${exp.location}`)
    lines.push('')
    lines.push(t(exp.descriptionKey))
    if (exp.achievementsKeys.length) {
      lines.push('')
      for (const achKey of exp.achievementsKeys) {
        lines.push(`- ${t(achKey)}`)
      }
    }
    if (exp.technologies.length) {
      lines.push('')
      lines.push(`**Stack:** ${exp.technologies.join(', ')}`)
    }
    lines.push('')
  }

  return lines.join('\n').trimEnd()
}

function renderProjectsSection(locale: AgentLocale): string {
  const t = (key: string) => resolveTranslation(locale, key)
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
    lines.push('')
    lines.push(t(project.descriptionKey))
    if (project.architectureHighlightsKey) {
      lines.push('')
      lines.push(`**${t('projects.highlights_label')}:** ${t(project.architectureHighlightsKey)}`)
    }
    if (project.technologies.length) {
      lines.push('')
      lines.push(`**Stack:** ${project.technologies.join(', ')}`)
    }
    lines.push('')
  }

  return lines.join('\n').trimEnd()
}

function renderSkillsSection(locale: AgentLocale): string {
  const t = (key: string) => resolveTranslation(locale, key)
  const lines: string[] = [
    locale === 'fr' ? '# Compétences techniques' : '# Technical Skills',
    ''
  ]

  for (const group of skillsData) {
    lines.push(`## ${t(group.titleKey)}`)
    const items = group.skills.map(s => (s.featured ? `**${s.name}**` : s.name))
    lines.push(items.join(', '))
    lines.push('')
  }

  lines.push(locale === 'fr' ? '## Certifications' : '## Certifications')
  lines.push('')
  for (const cert of certificationsData) {
    const datePart = cert.issueDate ? ` (${cert.issueDate})` : ''
    lines.push(`- [${cert.title}](${cert.verificationUrl}) — ${cert.issuer}${datePart}`)
  }

  return lines.join('\n')
}

function renderArticlesSection(locale: AgentLocale): string {
  const t = (key: string) => resolveTranslation(locale, key)
  const lines: string[] = [
    locale === 'fr' ? '# Articles & publications' : '# Articles & Publications',
    ''
  ]

  for (const article of articlesData) {
    lines.push(`- [${article.title}](${article.url}) (${article.platform}, ${article.date}) — ${t(article.descriptionKey)}`)
  }

  return lines.join('\n')
}

function renderLegalSection(locale: AgentLocale): string {
  const t = (key: string) => resolveTranslation(locale, key)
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

export function renderLlmsTxt(locale: AgentLocale = 'en'): string {
  const t = (key: string) => resolveTranslation(locale, key)
  const langQuery = locale === 'fr' ? '?lang=fr' : ''

  const featured = projectsData.filter(p => p.featured)
  const featuredLines = featured.map(
    p => `- [${p.title}](${p.liveUrl || p.githubUrl || `${SITE_URL}/${locale}/projects`}): ${t(p.descriptionKey)}`
  )

  return [
    ...renderHeader(locale),
    '',
    locale === 'fr' ? '## Projets phares' : '## Featured Projects',
    '',
    ...featuredLines,
    '',
    locale === 'fr' ? '## Pages Markdown pour agents' : '## Markdown Pages for Agents',
    '',
    `- [Full Portfolio (${locale.toUpperCase()})](${SITE_URL}/llms-full.txt${langQuery}): ${locale === 'fr' ? 'Version complète en un seul fichier Markdown.' : 'Complete single-file Markdown export.'}`,
    `- [${locale === 'fr' ? 'À propos' : 'About'}](${SITE_URL}/raw/about.md${langQuery})`,
    `- [${locale === 'fr' ? 'Projets' : 'Projects'}](${SITE_URL}/raw/projects.md${langQuery})`,
    `- [${locale === 'fr' ? 'Expérience' : 'Experience'}](${SITE_URL}/raw/experience.md${langQuery})`,
    `- [${locale === 'fr' ? 'Compétences & Certifications' : 'Skills & Certifications'}](${SITE_URL}/raw/skills.md${langQuery})`,
    `- [${locale === 'fr' ? 'Articles' : 'Articles'}](${SITE_URL}/raw/articles.md${langQuery})`,
    `- [${t('legal.title')}](${SITE_URL}/raw/legal.md${langQuery})`,
    '',
    locale === 'fr' ? '## Négociation de contenu' : '## Content Negotiation',
    '',
    locale === 'fr'
      ? `Envoyez \`Accept: text/markdown\` sur n'importe quelle page (ex. \`${SITE_URL}/fr/\`) pour obtenir directement sa version Markdown.`
      : `Send \`Accept: text/markdown\` to any page (e.g. \`${SITE_URL}/en/\`) to receive its Markdown representation directly.`
  ].join('\n')
}

export function renderLlmsFullTxt(locale: AgentLocale = 'en'): string {
  return [
    renderAboutSection(locale),
    '',
    '---',
    '',
    renderExperienceSection(locale),
    '',
    '---',
    '',
    renderProjectsSection(locale),
    '',
    '---',
    '',
    renderSkillsSection(locale),
    '',
    '---',
    '',
    renderArticlesSection(locale),
    '',
    '---',
    '',
    renderLegalSection(locale)
  ].join('\n')
}

export function renderRawPage(slug: string, locale: AgentLocale = 'en'): string | null {
  const normalized = slug.toLowerCase().replace(/\.md$/, '')
  switch (normalized) {
    case 'index':
      return renderLlmsTxt(locale)
    case 'about':
      return renderAboutSection(locale)
    case 'projects':
      return renderProjectsSection(locale)
    case 'experience':
      return renderExperienceSection(locale)
    case 'skills':
      return renderSkillsSection(locale)
    case 'articles':
      return renderArticlesSection(locale)
    case 'legal':
      return renderLegalSection(locale)
    default:
      return null
  }
}
