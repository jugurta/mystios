import { describe, it, expect } from 'vitest'
import {
  renderLlmsTxt,
  renderLlmsFullTxt,
  renderRawPage,
  parseAgentLocale
} from '../../server/utils/agentMarkdown'

describe('agentMarkdown generator', () => {
  it('parses agent locale safely', () => {
    expect(parseAgentLocale('fr')).toBe('fr')
    expect(parseAgentLocale('en')).toBe('en')
    expect(parseAgentLocale(undefined)).toBe('en')
    expect(parseAgentLocale('de')).toBe('en')
  })

  it('renders llms.txt index in EN and FR', () => {
    const en = renderLlmsTxt('en')
    const fr = renderLlmsTxt('fr')

    expect(en).toContain('# Jugurtha AIT OUFELLA')
    expect(en).toContain('MYSTIOS')
    expect(en).toContain('/llms-full.txt')
    expect(en).toContain('/raw/projects.md')

    expect(fr).toContain('# Jugurtha AIT OUFELLA')
    expect(fr).toContain('Projets phares')
    expect(fr).toContain('?lang=fr')
  })

  it('renders full portfolio markdown with experience, projects, skills, and legal info', () => {
    const full = renderLlmsFullTxt('en')

    expect(full).toContain('Professional Experience')
    expect(full).toContain('Selected Projects')
    expect(full).toContain('Technical Skills')
    expect(full).toContain('Certifications')
    expect(full).toContain('999 336 241')
  })

  it('renders raw pages by slug and handles .md suffix', () => {
    expect(renderRawPage('projects.md', 'en')).toContain('# Selected Projects')
    expect(renderRawPage('legal', 'fr')).toContain('999 336 241 00016')
    expect(renderRawPage('experience', 'fr')).toContain('# Expérience professionnelle')
    expect(renderRawPage('skills', 'en')).toContain('# Technical Skills')
    expect(renderRawPage('articles', 'en')).toContain('# Articles & Publications')
    expect(renderRawPage('about', 'en')).toContain('## About')
    expect(renderRawPage('index', 'en')).toContain('/llms-full.txt')
  })

  it('returns null for unknown slugs', () => {
    expect(renderRawPage('does-not-exist', 'en')).toBeNull()
  })
})
