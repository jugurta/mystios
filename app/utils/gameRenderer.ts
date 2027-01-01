import {
  WORLD_HEIGHT,
  GROUND_Y,
  gameZones,
  type ZonePalette,
  type SilhouetteStyle,
  type GameMilestone,
  type GameCollectible
} from '~/data/gameWorld'
import { techIcons } from '~/data/techIcons'

export const INK = '#1e1b2e'
export const PLAYER_W = 30
export const PLAYER_H = 54
export const MOVE_SPEED = 320

export interface HeroState {
  x: number
  y: number
  vx: number
  vy: number
  facing: number
  onGround: boolean
  runPhase: number
  landTimer: number
  squashX: number
  squashY: number
}

// Pre-parsed RGB tuples so palette blending does zero regex/parseInt per frame
type Rgb = readonly [number, number, number]

interface ParsedPalette {
  skyTop: Rgb
  skyMid: Rgb
  skyBottom: Rgb
  sunColor: Rgb
  farSilhouette: Rgb
  midSilhouette: Rgb
  accent: Rgb
  silhouetteStyle: SilhouetteStyle
}

function hexToRgb(hex: string): Rgb {
  const clean = hex.replace('#', '')
  const num = parseInt(clean.length === 3
    ? clean.split('').map(c => c + c).join('')
    : clean, 16)
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

function lerpRgb(a: Rgb, b: Rgb, t: number): string {
  const r = Math.round(a[0] + (b[0] - a[0]) * t)
  const g = Math.round(a[1] + (b[1] - a[1]) * t)
  const bl = Math.round(a[2] + (b[2] - a[2]) * t)
  return `rgb(${r}, ${g}, ${bl})`
}

const parsedPalettes: ParsedPalette[] = gameZones.map(z => ({
  skyTop: hexToRgb(z.palette.skyTop),
  skyMid: hexToRgb(z.palette.skyMid),
  skyBottom: hexToRgb(z.palette.skyBottom),
  sunColor: hexToRgb(z.palette.sunColor),
  farSilhouette: hexToRgb(z.palette.farSilhouette),
  midSilhouette: hexToRgb(z.palette.midSilhouette),
  accent: hexToRgb(z.palette.accent),
  silhouetteStyle: z.palette.silhouetteStyle
}))

export function getBlendedPalette(centerX: number): ZonePalette {
  const idx = gameZones.findIndex(z => centerX >= z.startX && centerX < z.endX)
  const currentIdx = idx === -1 ? gameZones.length - 1 : idx
  ensureZoneBackgroundLoaded(currentIdx)
  ensureZoneBackgroundLoaded(currentIdx + 1)
  const z = gameZones[currentIdx]!
  const transitionWidth = 220

  if (currentIdx < gameZones.length - 1) {
    const distToEnd = z.endX - centerX
    if (distToEnd < transitionWidth) {
      const a = parsedPalettes[currentIdx]!
      const b = parsedPalettes[currentIdx + 1]!
      const blend = Math.max(0, Math.min(1, 1 - distToEnd / transitionWidth))
      const t = blend * blend * (3 - 2 * blend)
      return {
        skyTop: lerpRgb(a.skyTop, b.skyTop, t),
        skyMid: lerpRgb(a.skyMid, b.skyMid, t),
        skyBottom: lerpRgb(a.skyBottom, b.skyBottom, t),
        sunColor: lerpRgb(a.sunColor, b.sunColor, t),
        farSilhouette: lerpRgb(a.farSilhouette, b.farSilhouette, t),
        midSilhouette: lerpRgb(a.midSilhouette, b.midSilhouette, t),
        accent: lerpRgb(a.accent, b.accent, t),
        silhouetteStyle: t > 0.5 ? b.silhouetteStyle : a.silhouetteStyle
      }
    }
  }
  return z.palette
}

// Fast deterministic integer hash (replaces Math.sin in silhouette loop)
function hash01(n: number): number {
  let x = (n | 0) ^ 0x9e3779b9
  x = Math.imul(x ^ (x >>> 16), 0x85ebca6b)
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35)
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296
}

// Lazy client-only Path2D cache so SSR never touches Path2D
const iconPathCache = new Map<string, Path2D[]>()
function getIconPaths(iconKey: string): Path2D[] {
  let cached = iconPathCache.get(iconKey)
  if (!cached) {
    const def = techIcons[iconKey]
    cached = def ? def.paths.map(d => new Path2D(d)) : []
    iconPathCache.set(iconKey, cached)
  }
  return cached
}

// Cached measureText widths for collectible label pills
const labelWidthCache = new Map<string, number>()
function getLabelWidth(ctx: CanvasRenderingContext2D, label: string): number {
  let w = labelWidthCache.get(label)
  if (w === undefined) {
    w = ctx.measureText(label).width
    labelWidthCache.set(label, w)
  }
  return w
}

// Client-only background image cache
const bgImageCache = new Map<string, HTMLImageElement>()

function ensureZoneBackgroundLoaded(index: number) {
  if (typeof Image === 'undefined') return
  const zone = gameZones[index]
  const src = zone?.backgroundImage
  if (!src || bgImageCache.has(src)) return
  const img = new Image()
  img.decoding = 'async'
  img.src = src
  bgImageCache.set(src, img)
}

export function preloadZoneBackgrounds() {
  ensureZoneBackgroundLoaded(0)
  ensureZoneBackgroundLoaded(1)
}

// Client-only hero sprite cache
type HeroSpriteState = 'stand' | 'run' | 'jump'

const HERO_SPRITE_PATHS: Record<HeroSpriteState, string> = {
  stand: '/images/game/hero-stand.webp',
  run: '/images/game/hero-run.webp',
  jump: '/images/game/hero-jump.webp'
}

const HERO_SPRITESHEET_PATH = '/images/game/hero-spritesheet.webp'
const HERO_SHEET_CELL = 160
const HERO_ANIM_FRAMES = {
  idle: [0, 1],
  run: [2, 3, 4, 5, 6, 7],
  jumpUp: [8, 9],
  jumpFall: [10, 11],
  land: [12, 13]
} as const

const heroSpriteCache: Partial<Record<HeroSpriteState, HTMLImageElement>> = {}
let heroSpritesheet: HTMLImageElement | null = null

function preloadFallbackHeroSprites() {
  for (const state of Object.keys(HERO_SPRITE_PATHS) as HeroSpriteState[]) {
    if (heroSpriteCache[state]) continue
    const img = new Image()
    img.src = HERO_SPRITE_PATHS[state]
    heroSpriteCache[state] = img
  }
}

export function preloadHeroSprites() {
  if (typeof Image === 'undefined') return
  if (!heroSpritesheet) {
    const sheet = new Image()
    sheet.onerror = preloadFallbackHeroSprites
    sheet.src = HERO_SPRITESHEET_PATH
    heroSpritesheet = sheet
  }
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  visibleWorldW: number,
  targetH: number,
  cameraX: number,
  alpha: number
) {
  if (!img.complete || img.naturalWidth === 0) return false
  const imgAspect = img.naturalWidth / img.naturalHeight
  const viewAspect = visibleWorldW / targetH

  let drawW = visibleWorldW
  let drawH = targetH
  if (imgAspect > viewAspect) {
    drawH = targetH
    drawW = targetH * imgAspect
  } else {
    drawW = visibleWorldW
    drawH = visibleWorldW / imgAspect
  }

  // Gentle horizontal parallax clamped to available overflow so edges never show
  const extraW = Math.max(0, drawW - visibleWorldW)
  const pan = extraW > 0 ? Math.max(0, Math.min(extraW, (cameraX * 0.08) % extraW)) : 0
  const offsetY = (targetH - drawH) * 0.5

  ctx.globalAlpha = alpha
  ctx.drawImage(img, -pan, offsetY, drawW, drawH)
  ctx.globalAlpha = 1
  return true
}

export function drawZoneBackground(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  cameraX: number,
  visibleWorldW: number
): boolean {
  const idx = gameZones.findIndex(z => centerX >= z.startX && centerX < z.endX)
  const currentIdx = idx === -1 ? gameZones.length - 1 : idx
  ensureZoneBackgroundLoaded(currentIdx)
  ensureZoneBackgroundLoaded(currentIdx + 1)
  const z = gameZones[currentIdx]!
  const currentImg = z.backgroundImage ? bgImageCache.get(z.backgroundImage) : undefined
  const drewCurrent = currentImg ? drawCoverImage(ctx, currentImg, visibleWorldW, GROUND_Y, cameraX, 1) : false

  let drewNext = false
  const transitionWidth = 220
  if (currentIdx < gameZones.length - 1) {
    const distToEnd = z.endX - centerX
    if (distToEnd < transitionWidth) {
      const next = gameZones[currentIdx + 1]!
      const nextImg = next.backgroundImage ? bgImageCache.get(next.backgroundImage) : undefined
      if (nextImg) {
        const blend = Math.max(0, Math.min(1, 1 - distToEnd / transitionWidth))
        const t = blend * blend * (3 - 2 * blend)
        drewNext = drawCoverImage(ctx, nextImg, visibleWorldW, GROUND_Y, cameraX, t)
      }
    }
  }

  if (drewCurrent || drewNext) {
    // Subtle atmospheric scrim so hero, platforms, and tech icons stand out clearly
    const scrim = ctx.createLinearGradient(0, 0, 0, GROUND_Y)
    scrim.addColorStop(0, 'rgba(15, 10, 25, 0.22)')
    scrim.addColorStop(0.55, 'rgba(15, 10, 25, 0.14)')
    scrim.addColorStop(1, 'rgba(15, 10, 25, 0.28)')
    ctx.fillStyle = scrim
    ctx.fillRect(0, 0, visibleWorldW, GROUND_Y)
    return true
  }

  return false
}

export function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + w, y, x + w, y + h, radius)
  ctx.arcTo(x + w, y + h, x, y + h, radius)
  ctx.arcTo(x, y + h, x, y, radius)
  ctx.arcTo(x, y, x + w, y, radius)
  ctx.closePath()
}

export function drawSilhouetteLayer(
  ctx: CanvasRenderingContext2D,
  style: SilhouetteStyle,
  color: string,
  cameraX: number,
  visibleWorldW: number,
  parallax: number,
  baseY: number,
  heightScale: number,
  alpha: number
) {
  ctx.save()
  ctx.fillStyle = color
  ctx.globalAlpha = alpha
  const step = 220
  const scroll = cameraX * parallax
  const firstIdx = Math.floor(scroll / step) - 1
  const count = Math.ceil(visibleWorldW / step) + 3

  for (let i = firstIdx; i < firstIdx + count; i++) {
    const sx = i * step - scroll
    const seed = hash01(i)

    if (style === 'citadel' || style === 'campus') {
      const towerH = (110 + seed * 90) * heightScale
      ctx.fillRect(sx + 20, baseY - towerH, 68, towerH)
      ctx.beginPath()
      ctx.arc(sx + 54, baseY - towerH, 34, Math.PI, 0)
      ctx.fill()
      ctx.fillRect(sx + 51, baseY - towerH - 58, 6, 30)

      const minH = (140 + (1 - seed) * 80) * heightScale
      ctx.fillRect(sx + 135, baseY - minH, 24, minH)
      ctx.beginPath()
      ctx.arc(sx + 147, baseY - minH, 14, Math.PI, 0)
      ctx.fill()
      ctx.fillRect(sx + 145, baseY - minH - 34, 4, 22)
      ctx.fillRect(sx + 88, baseY - 56 * heightScale, 132, 56 * heightScale)
    } else if (style === 'corporate' || style === 'cloud') {
      const h1 = (120 + seed * 100) * heightScale
      const h2 = (90 + (1 - seed) * 85) * heightScale
      ctx.fillRect(sx + 15, baseY - h1, 66, h1)
      ctx.fillRect(sx + 92, baseY - h2, 54, h2)
      if (style === 'cloud') {
        ctx.fillRect(sx + 46, baseY - h1 - 32, 4, 32)
        ctx.beginPath()
        ctx.arc(sx + 48, baseY - h1 - 36, 5, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.fillRect(sx + 156, baseY - (75 + seed * 55) * heightScale, 52, (75 + seed * 55) * heightScale)
    } else if (style === 'stadium') {
      ctx.beginPath()
      ctx.moveTo(sx, baseY)
      ctx.quadraticCurveTo(sx + 110, baseY - (140 + seed * 50) * heightScale, sx + 220, baseY)
      ctx.closePath()
      ctx.fill()
      ctx.fillRect(sx + 30, baseY - 55 * heightScale, 160, 55 * heightScale)
    } else if (style === 'fashion') {
      const h = (105 + seed * 60) * heightScale
      ctx.fillRect(sx + 18, baseY - h, 88, h)
      ctx.beginPath()
      ctx.moveTo(sx + 14, baseY - h)
      ctx.lineTo(sx + 30, baseY - h - 28 * heightScale)
      ctx.lineTo(sx + 94, baseY - h - 28 * heightScale)
      ctx.lineTo(sx + 110, baseY - h)
      ctx.closePath()
      ctx.fill()
      ctx.fillRect(sx + 122, baseY - (h * 0.8), 78, h * 0.8)
    } else {
      const h = (85 + seed * 45) * heightScale
      ctx.fillRect(sx + 12, baseY - h, 108, h)
      ctx.beginPath()
      ctx.moveTo(sx + 6, baseY - h)
      ctx.lineTo(sx + 66, baseY - h - 42 * heightScale)
      ctx.lineTo(sx + 126, baseY - h)
      ctx.closePath()
      ctx.fill()
      ctx.fillRect(sx + 132, baseY - h * 0.72, 76, h * 0.72)
    }
  }
  ctx.restore()
}

export function drawWoodenPlatform(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.fillStyle = 'rgba(15, 10, 25, 0.22)'
  drawRoundedRect(ctx, x + 3, y + 6, w, h, 4)
  ctx.fill()

  const woodGrad = ctx.createLinearGradient(0, y, 0, y + h)
  woodGrad.addColorStop(0, '#c08457')
  woodGrad.addColorStop(0.55, '#9c6644')
  woodGrad.addColorStop(1, '#7f4f24')
  ctx.fillStyle = woodGrad
  ctx.strokeStyle = INK
  ctx.lineWidth = 2.5
  drawRoundedRect(ctx, x, y, w, h, 4)
  ctx.fill()
  ctx.stroke()

  ctx.strokeStyle = 'rgba(60, 35, 15, 0.45)'
  ctx.lineWidth = 1.2
  ctx.beginPath()
  ctx.moveTo(x + 12, y + h * 0.38)
  ctx.lineTo(x + w - 12, y + h * 0.38)
  ctx.moveTo(x + 22, y + h * 0.72)
  ctx.lineTo(x + w - 24, y + h * 0.72)
  ctx.stroke()

  ctx.fillStyle = '#5c3a21'
  ctx.strokeStyle = INK
  ctx.lineWidth = 2
  ctx.fillRect(x + 14, y - 1, 10, h + 2)
  ctx.strokeRect(x + 14, y - 1, 10, h + 2)
  ctx.fillRect(x + w - 24, y - 1, 10, h + 2)
  ctx.strokeRect(x + w - 24, y - 1, 10, h + 2)
}

export function drawStoneGround(
  ctx: CanvasRenderingContext2D,
  startX: number,
  endX: number,
  accent: string
) {
  const tileW = 64
  const firstTile = Math.floor(startX / tileW) * tileW
  const spanW = endX - firstTile + tileW

  const stoneGrad = ctx.createLinearGradient(0, GROUND_Y, 0, WORLD_HEIGHT)
  stoneGrad.addColorStop(0, '#c89b74')
  stoneGrad.addColorStop(0.28, '#9f7054')
  stoneGrad.addColorStop(1, '#5e4338')
  ctx.fillStyle = stoneGrad
  ctx.fillRect(firstTile, GROUND_Y, spanW, WORLD_HEIGHT - GROUND_Y)

  ctx.fillStyle = '#e5b887'
  ctx.fillRect(firstTile, GROUND_Y, spanW, 18)

  ctx.fillStyle = accent
  ctx.fillRect(firstTile, GROUND_Y, spanW, 4)

  const friezeY = GROUND_Y + 20
  ctx.fillStyle = '#7f5a4a'
  ctx.fillRect(firstTile, friezeY, spanW, 20)

  ctx.strokeStyle = INK
  ctx.lineWidth = 2
  for (let x = firstTile; x < endX + tileW; x += tileW) {
    ctx.beginPath()
    ctx.moveTo(x, GROUND_Y)
    ctx.lineTo(x, GROUND_Y + 20)
    ctx.moveTo(x + tileW / 2, friezeY + 20)
    ctx.lineTo(x + tileW / 2, WORLD_HEIGHT)
    ctx.stroke()

    const cx = x + tileW / 2
    const cy = friezeY + 10
    ctx.fillStyle = '#d4a373'
    ctx.beginPath()
    ctx.moveTo(cx, cy - 6)
    ctx.lineTo(cx + 6, cy)
    ctx.lineTo(cx, cy + 6)
    ctx.lineTo(cx - 6, cy)
    ctx.closePath()
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = accent
    ctx.beginPath()
    ctx.arc(cx, cy, 2.2, 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.beginPath()
  ctx.moveTo(firstTile, GROUND_Y)
  ctx.lineTo(endX + tileW, GROUND_Y)
  ctx.moveTo(firstTile, friezeY)
  ctx.lineTo(endX + tileW, friezeY)
  ctx.moveTo(firstTile, friezeY + 20)
  ctx.lineTo(endX + tileW, friezeY + 20)
  ctx.stroke()
}

export function drawMilestone(
  ctx: CanvasRenderingContext2D,
  m: GameMilestone,
  isNear: boolean,
  elapsedTime: number,
  accent: string
) {
  if (m.kind === 'summit') {
    ctx.strokeStyle = INK
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.moveTo(m.x, m.y)
    ctx.lineTo(m.x, m.y - 128)
    ctx.stroke()

    ctx.strokeStyle = '#f8fafc'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(m.x, m.y)
    ctx.lineTo(m.x, m.y - 128)
    ctx.stroke()

    const wave = Math.sin(elapsedTime * 5) * 4
    ctx.fillStyle = '#dc2626'
    ctx.strokeStyle = INK
    ctx.lineWidth = 2.5
    ctx.beginPath()
    ctx.moveTo(m.x + 2, m.y - 124)
    ctx.lineTo(m.x + 82, m.y - 103 + wave)
    ctx.lineTo(m.x + 2, m.y - 80)
    ctx.closePath()
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 11px ui-monospace, monospace'
    ctx.textAlign = 'left'
    ctx.fillText('TODAY', m.x + 10, m.y - 98 + wave * 0.4)
    return
  }

  ctx.fillStyle = '#7f4f24'
  ctx.strokeStyle = INK
  ctx.lineWidth = 2.5
  ctx.fillRect(m.x - 4, m.y - 78, 8, 78)
  ctx.strokeRect(m.x - 4, m.y - 78, 8, 78)

  if (isNear) {
    ctx.strokeStyle = accent
    ctx.globalAlpha = 0.55 + Math.sin(elapsedTime * 6) * 0.25
    ctx.lineWidth = 4
    drawRoundedRect(ctx, m.x - 70, m.y - 120, 140, 52, 12)
    ctx.stroke()
    ctx.globalAlpha = 1
  }

  ctx.fillStyle = '#fffbeb'
  ctx.strokeStyle = INK
  ctx.lineWidth = 2.5
  drawRoundedRect(ctx, m.x - 66, m.y - 116, 132, 44, 10)
  ctx.fill()
  ctx.stroke()

  ctx.fillStyle = accent
  drawRoundedRect(ctx, m.x - 64, m.y - 114, 128, 6, 3)
  ctx.fill()

  ctx.fillStyle = INK
  ctx.font = 'bold 12px ui-sans-serif, system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(m.title, m.x, m.y - 93)

  ctx.fillStyle = '#57534e'
  ctx.font = '10px ui-monospace, monospace'
  ctx.fillText(m.period, m.x, m.y - 79)

  if (isNear) {
    const floatY = m.y - 136 + Math.sin(elapsedTime * 5) * 3
    ctx.fillStyle = '#dc2626'
    ctx.strokeStyle = INK
    ctx.lineWidth = 2
    drawRoundedRect(ctx, m.x - 14, floatY - 11, 28, 20, 6)
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 11px ui-monospace, monospace'
    ctx.fillText('E', m.x, floatY + 3)
  }
}

export function drawCollectible(
  ctx: CanvasRenderingContext2D,
  item: GameCollectible,
  elapsedTime: number,
  fallbackAccent: string
) {
  const bobY = item.y + Math.sin(elapsedTime * 3 + item.x * 0.02) * 5
  const iconDef = techIcons[item.iconKey]
  const brandColor = iconDef?.color || fallbackAccent

  ctx.fillStyle = brandColor
  ctx.globalAlpha = 0.22
  ctx.beginPath()
  ctx.arc(item.x, bobY, 24, 0, Math.PI * 2)
  ctx.fill()
  ctx.globalAlpha = 1

  ctx.fillStyle = '#fde047'
  ctx.strokeStyle = INK
  ctx.lineWidth = 2.4
  ctx.beginPath()
  ctx.arc(item.x, bobY, 17, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()

  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.arc(item.x, bobY, 13.5, 0, Math.PI * 2)
  ctx.fill()

  if (iconDef) {
    const paths = getIconPaths(item.iconKey)
    const iconScale = 18 / iconDef.viewBox
    ctx.save()
    ctx.translate(item.x - 9, bobY - 9)
    ctx.scale(iconScale, iconScale)
    if (iconDef.stroke) {
      ctx.strokeStyle = brandColor
      ctx.lineWidth = 2.1
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      for (let i = 0; i < paths.length; i++) ctx.stroke(paths[i]!)
    } else {
      ctx.fillStyle = brandColor
      for (let i = 0; i < paths.length; i++) ctx.fill(paths[i]!)
    }
    ctx.restore()
  }

  ctx.font = 'bold 10px ui-monospace, monospace'
  const pillW = getLabelWidth(ctx, item.label) + 12
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)'
  ctx.strokeStyle = INK
  ctx.lineWidth = 1.6
  drawRoundedRect(ctx, item.x - pillW / 2, bobY - 37, pillW, 16, 6)
  ctx.fill()
  ctx.stroke()

  ctx.fillStyle = INK
  ctx.textAlign = 'center'
  ctx.fillText(item.label, item.x, bobY - 25.5)
}

export function drawHeroCharacter(
  ctx: CanvasRenderingContext2D,
  player: HeroState,
  elapsedTime: number
) {
  const cx = player.x + PLAYER_W / 2
  const footY = player.y + PLAYER_H
  const speedRatio = Math.min(1, Math.abs(player.vx) / MOVE_SPEED)
  const isRunning = player.onGround && speedRatio > 0.12
  const swing = isRunning ? Math.sin(player.runPhase) : (player.onGround ? 0 : 0.75)

  ctx.save()
  ctx.translate(cx, footY)

  if (speedRatio > 0.65 && player.onGround) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)'
    ctx.lineWidth = 2
    ctx.lineCap = 'round'
    const dir = -player.facing
    ctx.beginPath()
    ctx.moveTo(dir * 20, -34)
    ctx.lineTo(dir * 46, -34)
    ctx.moveTo(dir * 16, -24)
    ctx.lineTo(dir * 38, -24)
    ctx.stroke()
  }

  // Dynamic ground shadow that shrinks and fades with height above GROUND_Y
  const heightAboveGround = Math.max(0, GROUND_Y - footY)
  const shadowFactor = Math.max(0.28, 1 - heightAboveGround / 280)
  ctx.fillStyle = `rgba(15, 10, 25, ${(0.28 * shadowFactor).toFixed(3)})`
  ctx.beginPath()
  ctx.ellipse(0, 0, 17 * shadowFactor, 4.5 * shadowFactor, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.scale(player.facing * player.squashX, player.squashY)

  // Prefer the multi-frame video sprite sheet when loaded
  if (heroSpritesheet && heroSpritesheet.complete && heroSpritesheet.naturalWidth > 0) {
    let frameIndex: number = HERO_ANIM_FRAMES.idle[0]
    let offsetY = 0

    if (!player.onGround) {
      if (player.vy < 80) {
        frameIndex = player.vy < -280 ? HERO_ANIM_FRAMES.jumpUp[0] : HERO_ANIM_FRAMES.jumpUp[1]
      } else {
        frameIndex = player.vy < 320 ? HERO_ANIM_FRAMES.jumpFall[0] : HERO_ANIM_FRAMES.jumpFall[1]
      }
    } else if (player.landTimer > 0 && Math.abs(player.vx) < 120) {
      frameIndex = player.landTimer > 0.07 ? HERO_ANIM_FRAMES.land[0] : HERO_ANIM_FRAMES.land[1]
    } else if (isRunning) {
      const frames = HERO_ANIM_FRAMES.run
      frameIndex = frames[Math.floor(player.runPhase) % frames.length]!
      ctx.rotate(0.05 * speedRatio)
      offsetY = -Math.abs(Math.sin((player.runPhase / frames.length) * Math.PI * 2)) * 2.5
    } else {
      const idleFrames = HERO_ANIM_FRAMES.idle
      frameIndex = idleFrames[Math.floor(elapsedTime * 0.45) % idleFrames.length]!
      const breathe = 1 + Math.sin(elapsedTime * 3) * 0.015
      ctx.scale(1, breathe)
    }

    const drawSize = 78
    ctx.drawImage(
      heroSpritesheet,
      frameIndex * HERO_SHEET_CELL,
      0,
      HERO_SHEET_CELL,
      HERO_SHEET_CELL,
      -drawSize / 2,
      -drawSize + 3 + offsetY,
      drawSize,
      drawSize
    )
    ctx.restore()
    return
  }

  const spriteState: HeroSpriteState = !player.onGround
    ? 'jump'
    : isRunning
      ? 'run'
      : 'stand'
  const sprite = heroSpriteCache[spriteState]

  if (sprite && sprite.complete && sprite.naturalWidth > 0) {
    let offsetY = 0
    if (isRunning) {
      ctx.rotate(0.06 * speedRatio)
      offsetY = -Math.abs(Math.sin(player.runPhase)) * 4
    } else if (player.onGround) {
      const breathe = 1 + Math.sin(elapsedTime * 3) * 0.015
      ctx.scale(1, breathe)
    }

    const spriteSize = 72
    ctx.drawImage(sprite, -spriteSize / 2, -spriteSize + 2 + offsetY, spriteSize, spriteSize)
    ctx.restore()
    return
  }

  if (isRunning) ctx.rotate(0.08 * speedRatio)

  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  ctx.strokeStyle = INK
  ctx.lineWidth = 2.2

  // Back arm
  ctx.save()
  ctx.translate(-3, -30)
  ctx.rotate(swing * 0.65)
  ctx.fillStyle = '#27272a'
  drawRoundedRect(ctx, -4, 0, 8, 16, 4)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#e7e5e4'
  drawRoundedRect(ctx, -3.5, 13, 7, 4, 1.5)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#f2c19c'
  ctx.beginPath()
  ctx.arc(0, 19, 3.6, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.restore()

  // Back leg
  ctx.save()
  ctx.translate(-2, -16)
  ctx.rotate(-swing * 0.65)
  ctx.fillStyle = '#334155'
  drawRoundedRect(ctx, -4.5, 0, 9, 13, 3.5)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#475569'
  ctx.fillRect(-4.5, 10, 9, 3)
  ctx.strokeRect(-4.5, 10, 9, 3)
  ctx.fillStyle = '#18181b'
  drawRoundedRect(ctx, -4, 12, 13, 6, 2.5)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#f8fafc'
  ctx.fillRect(-3.5, 16, 12, 2)
  ctx.restore()

  // Front leg
  ctx.save()
  ctx.translate(3, -16)
  ctx.rotate(swing * 0.65)
  ctx.fillStyle = '#334155'
  drawRoundedRect(ctx, -4.5, 0, 9, 13, 3.5)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#475569'
  ctx.fillRect(-4.5, 10, 9, 3)
  ctx.strokeRect(-4.5, 10, 9, 3)
  ctx.fillStyle = '#18181b'
  drawRoundedRect(ctx, -4, 12, 13, 6, 2.5)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#f8fafc'
  ctx.fillRect(-3.5, 16, 12, 2)
  ctx.restore()

  // Torso (white tee + open dark hoodie)
  ctx.fillStyle = '#f8fafc'
  drawRoundedRect(ctx, -9, -35, 18, 21, 5)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#27272a'
  drawRoundedRect(ctx, -11, -35, 9, 21, 4)
  ctx.fill()
  ctx.stroke()
  drawRoundedRect(ctx, 4, -35, 7, 21, 4)
  ctx.fill()
  ctx.stroke()

  // Front arm
  ctx.save()
  ctx.translate(4, -30)
  ctx.rotate(-swing * 0.7)
  ctx.fillStyle = '#27272a'
  drawRoundedRect(ctx, -4, 0, 8, 16, 4)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#e7e5e4'
  drawRoundedRect(ctx, -3.5, 13, 7, 4, 1.5)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#f2c19c'
  ctx.beginPath()
  ctx.arc(0, 19, 3.6, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.restore()

  // Head
  ctx.fillStyle = '#f2c19c'
  drawRoundedRect(ctx, -11, -59, 23, 22, 9)
  ctx.fill()
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(-10, -47, 3.2, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()

  // Trimmed beard
  ctx.fillStyle = '#3b261d'
  ctx.beginPath()
  ctx.moveTo(-9, -45)
  ctx.quadraticCurveTo(-8, -37, 2, -37)
  ctx.quadraticCurveTo(11, -37, 11.5, -43)
  ctx.lineTo(10, -43)
  ctx.quadraticCurveTo(8, -41, 2, -41)
  ctx.quadraticCurveTo(-6, -41, -7.5, -45)
  ctx.closePath()
  ctx.fill()

  // Hair
  ctx.fillStyle = '#2d1c15'
  ctx.beginPath()
  ctx.moveTo(-12, -49)
  ctx.quadraticCurveTo(-13, -63, 1, -63)
  ctx.quadraticCurveTo(13, -63, 12.5, -52)
  ctx.lineTo(9, -54)
  ctx.quadraticCurveTo(3, -57, -5, -54)
  ctx.quadraticCurveTo(-9, -52, -9.5, -46)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()

  // Eyebrows & eyes
  ctx.strokeStyle = '#2d1c15'
  ctx.lineWidth = 1.8
  ctx.beginPath()
  ctx.moveTo(0, -52)
  ctx.lineTo(5, -52.5)
  ctx.moveTo(7.5, -52.5)
  ctx.lineTo(11.5, -52)
  ctx.stroke()

  ctx.fillStyle = INK
  ctx.beginPath()
  ctx.arc(3, -48.5, 1.4, 0, Math.PI * 2)
  ctx.arc(9.5, -48.5, 1.4, 0, Math.PI * 2)
  ctx.fill()

  // Round glasses
  ctx.strokeStyle = INK
  ctx.lineWidth = 1.6
  ctx.beginPath()
  ctx.arc(3, -48.5, 4.1, 0, Math.PI * 2)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(9.8, -48.5, 3.8, 0, Math.PI * 2)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(6.8, -48.5)
  ctx.lineTo(6.1, -48.5)
  ctx.moveTo(-1.1, -48.5)
  ctx.lineTo(-9, -47.5)
  ctx.stroke()

  ctx.restore()
}
