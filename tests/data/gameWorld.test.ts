import { describe, it, expect } from 'vitest'
import {
  WORLD_WIDTH,
  gameZones,
  gamePlatforms,
  gameMilestones,
  gameCollectibles
} from '~/data/gameWorld'
import { techIcons } from '~/data/techIcons'
import { experiencesData } from '~/data/experience'

describe('gameWorld data integrity', () => {
  it('defines 8 chronological zones covering the full world width', () => {
    expect(gameZones).toHaveLength(8)
    expect(gameZones[0]?.startX).toBe(0)
    expect(gameZones[gameZones.length - 1]?.endX).toBe(WORLD_WIDTH)

    for (let i = 1; i < gameZones.length; i++) {
      expect(gameZones[i]!.startX).toBe(gameZones[i - 1]!.endX)
      expect(gameZones[i]!.endX).toBeGreaterThan(gameZones[i]!.startX)
    }
  })

  it('gives every zone a complete brand color palette', () => {
    for (const zone of gameZones) {
      expect(zone.palette.skyTop).toMatch(/^#[0-9a-fA-F]{6}$/)
      expect(zone.palette.skyMid).toMatch(/^#[0-9a-fA-F]{6}$/)
      expect(zone.palette.skyBottom).toMatch(/^#[0-9a-fA-F]{6}$/)
      expect(zone.palette.accent).toMatch(/^#[0-9a-fA-F]{6}$/)
      expect(zone.palette.silhouetteStyle).toBeTruthy()
    }
  })

  it('maps every collectible to a valid matching tech icon', () => {
    for (const item of gameCollectibles) {
      expect(techIcons[item.iconKey]).toBeDefined()
      expect(techIcons[item.iconKey]!.paths.length).toBeGreaterThan(0)
    }
  })

  it('links every experience milestone to a valid experience entry', () => {
    const validIds = new Set(experiencesData.map(e => e.id))
    const expMilestones = gameMilestones.filter(m => m.kind === 'experience')
    expect(expMilestones.length).toBe(experiencesData.length)

    for (const milestone of expMilestones) {
      expect(milestone.experienceId).toBeDefined()
      expect(validIds.has(milestone.experienceId!)).toBe(true)
    }
  })

  it('has unique IDs for all milestones and collectibles', () => {
    const milestoneIds = new Set(gameMilestones.map(m => m.id))
    expect(milestoneIds.size).toBe(gameMilestones.length)

    const collectibleIds = new Set(gameCollectibles.map(c => c.id))
    expect(collectibleIds.size).toBe(gameCollectibles.length)
  })

  it('has a continuous ground platform covering the world', () => {
    const ground = gamePlatforms.find(p => p.isGround)
    expect(ground).toBeDefined()
    expect(ground!.x).toBe(0)
    expect(ground!.width).toBe(WORLD_WIDTH)
  })
})
