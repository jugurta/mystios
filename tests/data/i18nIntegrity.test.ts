import fs from 'node:fs'
import path from 'node:path'
import { describe, it, expect } from 'vitest'
import { projectsData } from '~/data/projects'
import { experiencesData } from '~/data/experience'
import { skillsData } from '~/data/skills'
import { articlesData } from '~/data/articles'

const enPath = path.resolve(process.cwd(), 'i18n/locales/en.json')
const frPath = path.resolve(process.cwd(), 'i18n/locales/fr.json')

const en: Record<string, any> = JSON.parse(fs.readFileSync(enPath, 'utf-8'))
const fr: Record<string, any> = JSON.parse(fs.readFileSync(frPath, 'utf-8'))

function getNestedValue(obj: Record<string, any>, path: string): unknown {
  const parts = path.split('.')
  let current: any = obj
  for (const part of parts) {
    if (current === null || current === undefined || typeof current !== 'object') {
      return undefined
    }
    current = current[part]
  }
  return current
}

function getAllLeafKeys(obj: Record<string, any>, prefix = ''): string[] {
  const keys: string[] = []
  for (const [key, value] of Object.entries(obj)) {
    const fullPath = prefix ? `${prefix}.${key}` : key
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      keys.push(...getAllLeafKeys(value, fullPath))
    } else {
      keys.push(fullPath)
    }
  }
  return keys
}

describe('i18n Translation Key Integrity', () => {
  const enKeys = getAllLeafKeys(en)
  const frKeys = getAllLeafKeys(fr)

  it('contains matching translation key structures between English and French', () => {
    // Check that all EN keys exist in FR
    const missingInFr = enKeys.filter(k => getNestedValue(fr, k) === undefined)
    expect(missingInFr, `Missing in fr.json: ${missingInFr.join(', ')}`).toEqual([])

    // Check that all FR keys exist in EN
    const missingInEn = frKeys.filter(k => getNestedValue(en, k) === undefined)
    expect(missingInEn, `Missing in en.json: ${missingInEn.join(', ')}`).toEqual([])
  })

  it('contains non-empty translation strings in both languages', () => {
    for (const key of enKeys) {
      const valEn = getNestedValue(en, key)
      const valFr = getNestedValue(fr, key)

      expect(typeof valEn, `key "${key}" in en.json should be string but got ${typeof valEn} (${JSON.stringify(valEn)})`).toBe('string')
      expect((valEn as string).trim().length).toBeGreaterThan(0)

      expect(typeof valFr, `key "${key}" in fr.json should be string but got ${typeof valFr} (${JSON.stringify(valFr)})`).toBe('string')
      expect((valFr as string).trim().length).toBeGreaterThan(0)
    }
  })

  it('resolves all project translation keys in both en.json and fr.json', () => {
    for (const project of projectsData) {
      const descEn = getNestedValue(en, project.descriptionKey)
      const descFr = getNestedValue(fr, project.descriptionKey)
      expect(descEn, `Missing EN description for project ${project.id}`).toBeTruthy()
      expect(descFr, `Missing FR description for project ${project.id}`).toBeTruthy()

      if (project.architectureHighlightsKey) {
        const archEn = getNestedValue(en, project.architectureHighlightsKey)
        const archFr = getNestedValue(fr, project.architectureHighlightsKey)
        expect(archEn, `Missing EN highlights for project ${project.id}`).toBeTruthy()
        expect(archFr, `Missing FR highlights for project ${project.id}`).toBeTruthy()
      }
    }
  })

  it('resolves all experience translation keys in both en.json and fr.json', () => {
    for (const exp of experiencesData) {
      const roleEn = getNestedValue(en, exp.roleKey)
      const roleFr = getNestedValue(fr, exp.roleKey)
      expect(roleEn, `Missing EN role for exp ${exp.id}`).toBeTruthy()
      expect(roleFr, `Missing FR role for exp ${exp.id}`).toBeTruthy()

      const descEn = getNestedValue(en, exp.descriptionKey)
      const descFr = getNestedValue(fr, exp.descriptionKey)
      expect(descEn, `Missing EN description for exp ${exp.id}`).toBeTruthy()
      expect(descFr, `Missing FR description for exp ${exp.id}`).toBeTruthy()

      for (const achKey of exp.achievementsKeys) {
        const achEn = getNestedValue(en, achKey)
        const achFr = getNestedValue(fr, achKey)
        expect(achEn, `Missing EN achievement ${achKey} for exp ${exp.id}`).toBeTruthy()
        expect(achFr, `Missing FR achievement ${achKey} for exp ${exp.id}`).toBeTruthy()
      }
    }
  })

  it('resolves all skills group title translation keys in both en.json and fr.json', () => {
    for (const group of skillsData) {
      const titleEn = getNestedValue(en, group.titleKey)
      const titleFr = getNestedValue(fr, group.titleKey)
      expect(titleEn, `Missing EN title for skill group ${group.id}`).toBeTruthy()
      expect(titleFr, `Missing FR title for skill group ${group.id}`).toBeTruthy()
    }
  })

  it('resolves all article description translation keys in both en.json and fr.json', () => {
    for (const article of articlesData) {
      const descEn = getNestedValue(en, article.descriptionKey)
      const descFr = getNestedValue(fr, article.descriptionKey)
      expect(descEn, `Missing EN description for article ${article.id}`).toBeTruthy()
      expect(descFr, `Missing FR description for article ${article.id}`).toBeTruthy()
    }
  })
})
