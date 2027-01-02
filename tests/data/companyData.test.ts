import fs from 'node:fs'
import path from 'node:path'
import { describe, it, expect } from 'vitest'
import { companyProfileData, companyServicesData, clientReferencesData } from '~/data/company'
import { renderRawPage } from '../../server/utils/agentMarkdown'
import { generateAssistantReply } from '~/utils/portfolioAssistant'

const en = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'i18n/locales/en.json'), 'utf-8'))
const fr = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'i18n/locales/fr.json'), 'utf-8'))

function resolveKey(obj: Record<string, any>, key: string): unknown {
  return key.split('.').reduce<any>((acc, part) => (acc && typeof acc === 'object' ? acc[part] : undefined), obj)
}

describe('MYSTIOS Company fusion data', () => {
  it('defines 6 core company services with unique IDs and resolved EN/FR keys', () => {
    expect(companyServicesData).toHaveLength(6)
    const ids = companyServicesData.map(s => s.id)
    expect(new Set(ids)).toEqual(new Set(['web', 'mobile', 'ai', 'deployment', 'cloud', 'architecture']))

    for (const service of companyServicesData) {
      for (const key of [service.titleKey, service.shortDescKey, service.longDescKey, ...service.deliverablesKeys, ...service.useCasesKeys]) {
        expect(resolveKey(en, key), `Missing EN key: ${key}`).toBeTruthy()
        expect(resolveKey(fr, key), `Missing FR key: ${key}`).toBeTruthy()
      }
      expect(service.stack.length).toBeGreaterThanOrEqual(4)
    }
  })

  it('defines verified legal profile and enterprise client references', () => {
    expect(companyProfileData.siren).toBe('999 336 241')
    expect(clientReferencesData.length).toBeGreaterThanOrEqual(5)
    for (const client of clientReferencesData) {
      expect(resolveKey(en, client.sectorKey)).toBeTruthy()
      expect(resolveKey(fr, client.sectorKey)).toBeTruthy()
    }
  })

  it('exposes MYSTIOS services in Agent Markdown and AI Assistant', () => {
    const mdEn = renderRawPage('services.md', 'en')
    const mdFr = renderRawPage('company', 'fr')
    expect(mdEn).toContain('MYSTIOS Company Services')
    expect(mdEn).toContain('AI-Integrated Development')
    expect(mdFr).toContain('Services MYSTIOS')

    const reply = generateAssistantReply('What services does MYSTIOS offer?', 'en', k => k)
    expect(reply.text).toContain('MYSTIOS')
    expect(reply.cards).toHaveLength(6)
  })
})
