import en from '../../i18n/locales/en.json'
import fr from '../../i18n/locales/fr.json'
import { projectsData } from '../../app/data/projects'
import {
  renderAboutSection,
  renderArticlesSection,
  renderExperienceSection,
  renderHeader,
  renderLegalSection,
  renderProjectsSection,
  renderServicesSection,
  renderSkillsSection
} from './agentMarkdownSections'

export type AgentLocale = 'en' | 'fr'

const SITE_URL = 'https://mystios.vercel.app'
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
  if (typeof current === 'string') {
    return current
  }
  if (typeof current === 'function') {
    try {
      const rendered = current({
        normalize: (items: unknown[]) => items.join(''),
        interpolate: (val: unknown) => String(val ?? ''),
        literal: (val: string) => val
      })
      if (typeof rendered === 'string') return rendered
    } catch {
      // fall through
    }
  }
  if (current && typeof current === 'object') {
    if (typeof current.loc?.source === 'string') return current.loc.source
    if (typeof current.b?.s === 'string') return current.b.s
  }
  return key
}

export function renderLlmsTxt(locale: AgentLocale = 'en'): string {
  const t = (key: string) => resolveTranslation(locale, key)
  const langQuery = locale === 'fr' ? '?lang=fr' : ''

  const featuredLines = projectsData
    .filter(p => p.featured)
    .map(p => `- [${p.title}](${p.liveUrl || p.githubUrl || `${SITE_URL}/${locale}/projects`}): ${t(p.descriptionKey)}`)

  return [
    ...renderHeader(locale, t),
    '',
    locale === 'fr' ? '## Projets phares' : '## Featured Projects',
    '',
    ...featuredLines,
    '',
    locale === 'fr' ? '## Pages Markdown pour agents' : '## Markdown Pages for Agents',
    '',
    `- [Full Portfolio (${locale.toUpperCase()})](${SITE_URL}/llms-full.txt${langQuery}): ${locale === 'fr' ? 'Version complète en un seul fichier Markdown.' : 'Complete single-file Markdown export.'}`,
    `- [${locale === 'fr' ? 'Services MYSTIOS' : 'MYSTIOS Company Services'}](${SITE_URL}/raw/services.md${langQuery})`,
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
  const t = (key: string) => resolveTranslation(locale, key)
  return [
    renderAboutSection(locale, t),
    '', '---', '',
    renderServicesSection(locale, t),
    '', '---', '',
    renderExperienceSection(locale, t),
    '', '---', '',
    renderProjectsSection(locale, t),
    '', '---', '',
    renderSkillsSection(locale, t),
    '', '---', '',
    renderArticlesSection(locale, t),
    '', '---', '',
    renderLegalSection(t)
  ].join('\n')
}

export function renderRawPage(slug: string, locale: AgentLocale = 'en'): string | null {
  const t = (key: string) => resolveTranslation(locale, key)
  const normalized = slug.toLowerCase().replace(/\.md$/, '')
  switch (normalized) {
    case 'index':
      return renderLlmsTxt(locale)
    case 'about':
      return renderAboutSection(locale, t)
    case 'services':
    case 'company':
      return renderServicesSection(locale, t)
    case 'projects':
      return renderProjectsSection(locale, t)
    case 'experience':
      return renderExperienceSection(locale, t)
    case 'skills':
      return renderSkillsSection(locale, t)
    case 'articles':
      return renderArticlesSection(locale, t)
    case 'legal':
      return renderLegalSection(t)
    default:
      return null
  }
}
