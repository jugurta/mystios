import { describe, expect, it } from 'vitest'
import { architectureBlueprintsData } from '~/data/architectureBlueprints'

describe('architectureBlueprintsData', () => {
  it('defines 3 blueprints with unique IDs', () => {
    expect(architectureBlueprintsData).toHaveLength(3)
    const ids = architectureBlueprintsData.map(b => b.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has unique layer IDs, valid connections, non-empty tech and snippets', () => {
    for (const bp of architectureBlueprintsData) {
      expect(bp.layers.length).toBeGreaterThanOrEqual(3)
      const layerIds = new Set(bp.layers.map(l => l.id))
      expect(layerIds.size).toBe(bp.layers.length)

      for (const layer of bp.layers) {
        expect(layer.tech.length).toBeGreaterThan(0)
        expect(layer.codeSnippet.trim().length).toBeGreaterThan(0)
        expect(layer.responsibilitiesKeys.length).toBeGreaterThan(0)
        for (const conn of layer.connections) {
          expect(layerIds.has(conn)).toBe(true)
          expect(conn).not.toBe(layer.id)
        }
      }
    }
  })
})
