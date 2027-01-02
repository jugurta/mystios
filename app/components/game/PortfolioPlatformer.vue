<script setup lang="ts">
import {
  WORLD_WIDTH,
  WORLD_HEIGHT,
  GROUND_Y,
  SUMMIT_FLAG_X,
  gameZones,
  gamePlatforms,
  gameMilestones,
  gameCollectibles,
  type GameMilestone
} from '~/data/gameWorld'
import { techIcons } from '~/data/techIcons'
import { experiencesData, type ExperienceItem } from '~/data/experience'
import {
  INK,
  PLAYER_W,
  PLAYER_H,
  MOVE_SPEED,
  getBlendedPalette,
  preloadZoneBackgrounds,
  preloadHeroSprites,
  drawZoneBackground,
  drawSilhouetteLayer,
  drawWoodenPlatform,
  drawStoneGround,
  drawMilestone,
  drawCollectible,
  drawHeroCharacter
} from '~/utils/gameRenderer'

const emit = defineEmits<{
  (e: 'switch-to-classic'): void
}>()

const { t } = useI18n()
const localePath = useLocalePath()

const containerRef = ref<HTMLElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)

const currentZoneId = ref<string>('studies')
const progressPct = ref<number>(0)
const collectedIds = ref<Set<string>>(new Set())
const nearbyMilestone = ref<GameMilestone | null>(null)
const selectedMilestone = ref<GameMilestone | null>(null)
const isMilestoneOpen = ref(false)
const isSummitOpen = ref(false)
const hasReachedSummit = ref(false)

// Speedrun timer & localStorage persistence
const BEST_TIME_KEY = 'mystios_game_best_time_ms'
const BEST_SCORE_KEY = 'mystios_game_best_score'
const MUTE_KEY = 'mystios_game_muted'

const runTimeMs = ref<number>(0)
let rawRunTimeMs = 0
const timerStarted = ref<boolean>(false)
const bestTimeMs = ref<number | null>(null)
const bestScore = ref<number>(0)
const isNewBestTime = ref<boolean>(false)
const isMuted = ref<boolean>(false)

function formatTime(ms: number): string {
  const totalSec = ms / 1000
  const mins = Math.floor(totalSec / 60)
  const secs = Math.floor(totalSec % 60)
  const tenths = Math.floor((ms % 1000) / 100)
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`
}

const formattedRunTime = computed(() => formatTime(runTimeMs.value))
const formattedBestTime = computed(() => (bestTimeMs.value !== null ? formatTime(bestTimeMs.value) : null))

// Lightweight retro Web Audio API SFX
let audioCtx: AudioContext | null = null
function playTone(freq: number, endFreq: number, duration: number, type: OscillatorType = 'square', gainPeak = 0.06) {
  if (isMuted.value || typeof window === 'undefined') return
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext
    if (!AudioCtx) return
    if (!audioCtx) audioCtx = new AudioCtx()
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {})
    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(endFreq, audioCtx.currentTime + duration)
    gain.gain.setValueAtTime(gainPeak, audioCtx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration)
    osc.connect(gain)
    gain.connect(audioCtx.destination)
    osc.start()
    osc.stop(audioCtx.currentTime + duration)
  } catch {
    // ignore audio errors
  }
}

function playJumpSfx() {
  playTone(260, 520, 0.1, 'square', 0.04)
}

function playCollectSfx() {
  playTone(580, 980, 0.12, 'triangle', 0.07)
}

function playSummitSfx() {
  const notes = [523, 659, 784, 1046]
  notes.forEach((n, i) => {
    setTimeout(() => playTone(n, n * 1.02, 0.18, 'triangle', 0.07), i * 95)
  })
}

function toggleMute() {
  isMuted.value = !isMuted.value
  try {
    localStorage.setItem(MUTE_KEY, isMuted.value ? '1' : '0')
  } catch {
    // ignore storage errors
  }
}

function loadRecords() {
  try {
    const storedTime = localStorage.getItem(BEST_TIME_KEY)
    if (storedTime) bestTimeMs.value = Number(storedTime) || null
    const storedScore = localStorage.getItem(BEST_SCORE_KEY)
    if (storedScore) bestScore.value = Number(storedScore) || 0
    isMuted.value = localStorage.getItem(MUTE_KEY) === '1'
  } catch {
    // ignore storage errors
  }
}

function saveScoreRecord(score: number) {
  if (score > bestScore.value) {
    bestScore.value = score
    try {
      localStorage.setItem(BEST_SCORE_KEY, String(score))
    } catch {
      // ignore storage errors
    }
  }
}

function saveTimeRecord(ms: number) {
  if (bestTimeMs.value === null || ms < bestTimeMs.value) {
    bestTimeMs.value = ms
    isNewBestTime.value = true
    try {
      localStorage.setItem(BEST_TIME_KEY, String(Math.round(ms)))
    } catch {
      // ignore storage errors
    }
  } else {
    isNewBestTime.value = false
  }
}

const currentZone = computed(() =>
  gameZones.find(z => z.id === currentZoneId.value) ?? gameZones[0]!
)

const selectedExperience = computed<ExperienceItem | null>(() => {
  if (!selectedMilestone.value?.experienceId) return null
  return experiencesData.find(e => e.id === selectedMilestone.value!.experienceId) ?? null
})

const totalCollectibles = gameCollectibles.length
const collectedCount = computed(() => collectedIds.value.size)

// Physics & loop constants
const GRAVITY = 1550
const JUMP_SPEED = -600
const COYOTE_MAX = 0.1
const JUMP_BUFFER_MAX = 0.1
const MAX_PARTICLES = 80

const player = {
  x: 110,
  y: GROUND_Y - PLAYER_H,
  vx: 0,
  vy: 0,
  facing: 1,
  onGround: true,
  coyoteTimer: 0,
  jumpBufferTimer: 0,
  runPhase: 0,
  landTimer: 0,
  squashX: 1,
  squashY: 1
}

let cameraX = 0
let rafId: number | null = null
let lastTime = 0
let elapsedTime = 0
let resizeObserver: ResizeObserver | null = null
let viewW = 1000
let viewH = WORLD_HEIGHT
let scale = 1

const keys = { left: false, right: false, jump: false }
const touch = { left: false, right: false }

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  size: number
  color: string
}
const particles: Particle[] = []

function spawnBurst(x: number, y: number, color: string, count = 10, spread = 160) {
  for (let i = 0; i < count; i++) {
    if (particles.length >= MAX_PARTICLES) break
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4
    const speed = spread * (0.4 + Math.random() * 0.6)
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 40,
      life: 0.45 + Math.random() * 0.25,
      maxLife: 0.7,
      size: 3 + Math.random() * 3,
      color
    })
  }
}

function spawnLandingDust(x: number, y: number, countPerSide = 4) {
  for (const dir of [-1, 1]) {
    for (let i = 0; i < countPerSide; i++) {
      if (particles.length >= MAX_PARTICLES) break
      const speed = 45 + Math.random() * 85
      particles.push({
        x: x + dir * (6 + Math.random() * 8),
        y: y - 2 - Math.random() * 4,
        vx: dir * speed,
        vy: -25 - Math.random() * 65,
        life: 0.3 + Math.random() * 0.22,
        maxLife: 0.52,
        size: 4 + Math.random() * 3.5,
        color: i % 2 === 0 ? '#e2d5c3' : '#d4c3aa'
      })
    }
  }
}

function resetGame() {
  player.x = 110
  player.y = GROUND_Y - PLAYER_H
  player.vx = 0
  player.vy = 0
  player.facing = 1
  player.onGround = true
  player.coyoteTimer = 0
  player.jumpBufferTimer = 0
  player.runPhase = 0
  player.landTimer = 0
  player.squashX = 1
  player.squashY = 1
  cameraX = 0
  collectedIds.value = new Set()
  hasReachedSummit.value = false
  isSummitOpen.value = false
  isMilestoneOpen.value = false
  selectedMilestone.value = null
  nearbyMilestone.value = null
  currentZoneId.value = 'studies'
  progressPct.value = 0
  runTimeMs.value = 0
  rawRunTimeMs = 0
  timerStarted.value = false
  isNewBestTime.value = false
  particles.length = 0
}

function openMilestone(milestone: GameMilestone) {
  if (milestone.kind === 'summit') {
    isSummitOpen.value = true
    return
  }
  selectedMilestone.value = milestone
  isMilestoneOpen.value = true
}

function triggerJump() {
  player.jumpBufferTimer = JUMP_BUFFER_MAX
}

function handleKeyDown(e: KeyboardEvent) {
  if (isMilestoneOpen.value || isSummitOpen.value) {
    if (e.code === 'Escape') {
      isMilestoneOpen.value = false
      isSummitOpen.value = false
    }
    return
  }

  switch (e.code) {
    case 'ArrowLeft':
    case 'KeyA':
    case 'KeyQ':
      keys.left = true
      e.preventDefault()
      break
    case 'ArrowRight':
    case 'KeyD':
      keys.right = true
      e.preventDefault()
      break
    case 'Space':
    case 'ArrowUp':
    case 'KeyW':
    case 'KeyZ':
      if (!keys.jump) triggerJump()
      keys.jump = true
      e.preventDefault()
      break
    case 'KeyE':
    case 'Enter':
      if (nearbyMilestone.value) {
        openMilestone(nearbyMilestone.value)
        e.preventDefault()
      }
      break
  }
}

function handleKeyUp(e: KeyboardEvent) {
  switch (e.code) {
    case 'ArrowLeft':
    case 'KeyA':
    case 'KeyQ':
      keys.left = false
      break
    case 'ArrowRight':
    case 'KeyD':
      keys.right = false
      break
    case 'Space':
    case 'ArrowUp':
    case 'KeyW':
    case 'KeyZ':
      keys.jump = false
      if (player.vy < -220) player.vy *= 0.6
      break
  }
}

function handleCanvasClick(e: MouseEvent) {
  const canvas = canvasRef.value
  if (!canvas || isMilestoneOpen.value || isSummitOpen.value) return
  const rect = canvas.getBoundingClientRect()
  const clickWorldX = (e.clientX - rect.left) / scale + cameraX
  const clickWorldY = (e.clientY - rect.top) / scale

  for (let i = 0; i < gameMilestones.length; i++) {
    const m = gameMilestones[i]!
    if (Math.abs(clickWorldX - m.x) < 68 && clickWorldY >= m.y - 125 && clickWorldY <= m.y + 10) {
      openMilestone(m)
      return
    }
  }
}

function updatePhysics(dt: number) {
  elapsedTime += dt

  const modalOpen = isMilestoneOpen.value || isSummitOpen.value
  const moveLeft = !modalOpen && (keys.left || touch.left)
  const moveRight = !modalOpen && (keys.right || touch.right)

  let targetVx = 0
  if (moveLeft) targetVx -= MOVE_SPEED
  if (moveRight) targetVx += MOVE_SPEED

  if (!modalOpen && !hasReachedSummit.value) {
    if (moveLeft || moveRight || player.jumpBufferTimer > 0) {
      timerStarted.value = true
    }
    if (timerStarted.value) {
      rawRunTimeMs += dt * 1000
      const quantized = Math.floor(rawRunTimeMs / 100) * 100
      if (quantized !== runTimeMs.value) {
        runTimeMs.value = quantized
      }
    }
  }

  const accel = player.onGround ? 14 : 9
  player.vx += (targetVx - player.vx) * (1 - Math.exp(-accel * dt))
  if (Math.abs(player.vx) < 2 && targetVx === 0) player.vx = 0

  if (moveRight) player.facing = 1
  if (moveLeft) player.facing = -1

  player.x = Math.max(20, Math.min(WORLD_WIDTH - PLAYER_W - 20, player.x + player.vx * dt))

  if (player.onGround) {
    player.coyoteTimer = COYOTE_MAX
  } else {
    player.coyoteTimer = Math.max(0, player.coyoteTimer - dt)
  }

  if (player.jumpBufferTimer > 0 && !modalOpen) {
    player.jumpBufferTimer = Math.max(0, player.jumpBufferTimer - dt)
    if (player.coyoteTimer > 0) {
      player.vy = JUMP_SPEED
      player.onGround = false
      player.coyoteTimer = 0
      player.jumpBufferTimer = 0
      player.squashX = 0.85
      player.squashY = 1.16
      spawnBurst(player.x + PLAYER_W / 2, player.y + PLAYER_H, '#e5b887', 7, 100)
      playJumpSfx()
    }
  }

  const prevBottom = player.y + PLAYER_H
  player.vy = Math.min(980, player.vy + GRAVITY * dt)
  player.y += player.vy * dt

  const wasOnGround = player.onGround
  player.onGround = false

  const playerBottom = player.y + PLAYER_H
  for (let i = 0; i < gamePlatforms.length; i++) {
    const plat = gamePlatforms[i]!
    const withinX = player.x + PLAYER_W - 4 > plat.x && player.x + 4 < plat.x + plat.width
    if (withinX && player.vy >= 0 && prevBottom <= plat.y + 10 && playerBottom >= plat.y) {
      player.y = plat.y - PLAYER_H
      player.vy = 0
      player.onGround = true
      if (!wasOnGround) {
        player.squashX = 1.16
        player.squashY = 0.86
        player.landTimer = 0.14
        spawnLandingDust(player.x + PLAYER_W / 2, player.y + PLAYER_H)
      }
      break
    }
  }

  if (player.y + PLAYER_H > GROUND_Y) {
    player.y = GROUND_Y - PLAYER_H
    player.vy = 0
    player.onGround = true
    if (!wasOnGround) {
      player.squashX = 1.16
      player.squashY = 0.86
      player.landTimer = 0.14
      spawnLandingDust(player.x + PLAYER_W / 2, player.y + PLAYER_H)
    }
  }

  player.landTimer = Math.max(0, player.landTimer - dt)
  const squashFactor = 1 - Math.exp(-14 * dt)
  player.squashX += (1 - player.squashX) * squashFactor
  player.squashY += (1 - player.squashY) * squashFactor

  if (player.onGround && Math.abs(player.vx) > 20) {
    player.runPhase += Math.abs(player.vx) * dt * 0.036
  }

  const visibleWorldW = viewW / scale
  const lookAhead = player.facing * 85
  const targetCamX = Math.max(
    0,
    Math.min(WORLD_WIDTH - visibleWorldW, player.x + PLAYER_W / 2 + lookAhead - visibleWorldW * 0.42)
  )
  cameraX += (targetCamX - cameraX) * (1 - Math.exp(-6 * dt))

  // Dirty-checked Vue ref updates (avoid triggering reactivity every frame)
  const centerX = player.x + PLAYER_W / 2
  const zone = gameZones.find(z => centerX >= z.startX && centerX < z.endX) ?? gameZones[gameZones.length - 1]!
  if (zone.id !== currentZoneId.value) {
    currentZoneId.value = zone.id
  }
  const nextPct = Math.min(100, Math.round((centerX / SUMMIT_FLAG_X) * 100))
  if (nextPct !== progressPct.value) {
    progressPct.value = nextPct
  }

  // Collectible checks
  const centerY = player.y + PLAYER_H / 2
  for (let i = 0; i < gameCollectibles.length; i++) {
    const item = gameCollectibles[i]!
    if (collectedIds.value.has(item.id)) continue
    const bobY = item.y + Math.sin(elapsedTime * 3 + item.x * 0.02) * 5
    const dx = centerX - item.x
    const dy = centerY - bobY
    if (dx * dx + dy * dy < 40 * 40) {
      const next = new Set(collectedIds.value)
      next.add(item.id)
      collectedIds.value = next
      saveScoreRecord(next.size)
      playCollectSfx()
      spawnBurst(item.x, bobY, techIcons[item.iconKey]?.color || '#f59e0b', 12, 180)
      spawnBurst(item.x, bobY, '#fde047', 6, 120)
    }
  }

  // Nearby milestone check (dirty-checked)
  let foundMilestone: GameMilestone | null = null
  for (let i = 0; i < gameMilestones.length; i++) {
    const m = gameMilestones[i]!
    if (Math.abs(centerX - m.x) < 78 && Math.abs(player.y + PLAYER_H - m.y) < 130) {
      foundMilestone = m
      break
    }
  }
  if (foundMilestone?.id !== nearbyMilestone.value?.id) {
    nearbyMilestone.value = foundMilestone
  }

  // Summit victory check
  if (!hasReachedSummit.value && centerX >= SUMMIT_FLAG_X - 35 && player.y + PLAYER_H <= 360) {
    hasReachedSummit.value = true
    isSummitOpen.value = true
    runTimeMs.value = rawRunTimeMs
    saveTimeRecord(rawRunTimeMs)
    saveScoreRecord(collectedIds.value.size)
    playSummitSfx()
    spawnBurst(SUMMIT_FLAG_X, 270, '#f97316', 24, 250)
    spawnBurst(SUMMIT_FLAG_X, 240, '#fde047', 18, 220)
    spawnBurst(SUMMIT_FLAG_X, 260, '#a855f7', 16, 200)
  }

  // O(1) swap-and-pop particle update
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i]!
    p.life -= dt
    if (p.life <= 0) {
      const last = particles.pop()!
      if (i < particles.length) particles[i] = last
      continue
    }
    p.vy += 420 * dt
    p.x += p.vx * dt
    p.y += p.vy * dt
  }
}

function render() {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const visibleWorldW = viewW / scale
  const palette = getBlendedPalette(player.x + PLAYER_W / 2)

  ctx.save()
  ctx.scale(scale, scale)

  // Sky gradient fallback (always behind images while loading or on Summit zone)
  const skyGrad = ctx.createLinearGradient(0, 0, 0, GROUND_Y)
  skyGrad.addColorStop(0, palette.skyTop)
  skyGrad.addColorStop(0.58, palette.skyMid)
  skyGrad.addColorStop(1, palette.skyBottom)
  ctx.fillStyle = skyGrad
  ctx.fillRect(0, 0, visibleWorldW, WORLD_HEIGHT)

  // Career zone artwork background (cross-fades between entities)
  const hasBgImage = drawZoneBackground(ctx, player.x + PLAYER_W / 2, cameraX, visibleWorldW)

  if (!hasBgImage) {
    // Sun/moon disc & halo
    const sunX = visibleWorldW * 0.72
    const sunY = 175
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 18, sunX, sunY, 150)
    sunGlow.addColorStop(0, palette.sunColor)
    sunGlow.addColorStop(0.35, 'rgba(255, 255, 255, 0.25)')
    sunGlow.addColorStop(1, 'rgba(255, 255, 255, 0)')
    ctx.fillStyle = sunGlow
    ctx.beginPath()
    ctx.arc(sunX, sunY, 150, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = palette.sunColor
    ctx.globalAlpha = 0.85
    ctx.beginPath()
    ctx.arc(sunX, sunY, 44, 0, Math.PI * 2)
    ctx.fill()
    ctx.globalAlpha = 1

    // Drifting clouds
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)'
    const cloudWrap = visibleWorldW + 320
    for (let i = 0; i < 10; i++) {
      const cx = (((i * 310 - cameraX * 0.1) % cloudWrap) + cloudWrap) % cloudWrap - 160
      const cy = 62 + (i % 3) * 44
      ctx.beginPath()
      ctx.roundRect(cx, cy, 125 + (i % 2) * 40, 26, 13)
      ctx.fill()
    }

    // Tailored multi-layer entity silhouettes
    drawSilhouetteLayer(ctx, palette.silhouetteStyle, palette.farSilhouette, cameraX, visibleWorldW, 0.22, GROUND_Y - 12, 1.05, 0.72)
    drawSilhouetteLayer(ctx, palette.silhouetteStyle, palette.midSilhouette, cameraX, visibleWorldW, 0.42, GROUND_Y, 0.78, 0.88)
  }

  // World space
  ctx.save()
  ctx.translate(-cameraX, 0)

  // Backdrop entity typography
  ctx.textAlign = 'left'
  for (let i = 0; i < gameZones.length; i++) {
    const zone = gameZones[i]!
    if (zone.id === 'summit') continue
    if (zone.endX < cameraX - 200 || zone.startX > cameraX + visibleWorldW + 200) continue
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)'
    ctx.font = '800 50px ui-sans-serif, system-ui, sans-serif'
    ctx.fillText(zone.label.toUpperCase(), zone.startX + 40, 118)
    ctx.font = '600 15px ui-monospace, monospace'
    ctx.fillStyle = 'rgba(255, 255, 255, 0.42)'
    ctx.fillText(zone.period, zone.startX + 42, 142)
  }

  // Stone ground & wooden floating platforms
  drawStoneGround(ctx, cameraX - 64, cameraX + visibleWorldW + 64, palette.accent)
  for (let i = 0; i < gamePlatforms.length; i++) {
    const plat = gamePlatforms[i]!
    if (plat.isGround) continue
    if (plat.x + plat.width < cameraX - 40 || plat.x > cameraX + visibleWorldW + 40) continue
    drawWoodenPlatform(ctx, plat.x, plat.y, plat.width, plat.height)
  }

  // Milestones
  for (let i = 0; i < gameMilestones.length; i++) {
    const m = gameMilestones[i]!
    if (m.x < cameraX - 160 || m.x > cameraX + visibleWorldW + 160) continue
    drawMilestone(ctx, m, nearbyMilestone.value?.id === m.id, elapsedTime, palette.accent)
  }

  // Tech collectibles
  for (let i = 0; i < gameCollectibles.length; i++) {
    const item = gameCollectibles[i]!
    if (collectedIds.value.has(item.id)) continue
    if (item.x < cameraX - 80 || item.x > cameraX + visibleWorldW + 80) continue
    drawCollectible(ctx, item, elapsedTime, palette.accent)
  }

  // Illustrated hero character
  drawHeroCharacter(ctx, player, elapsedTime)

  // Particles (single strokeStyle/lineWidth setup outside loop)
  if (particles.length > 0) {
    ctx.strokeStyle = INK
    ctx.lineWidth = 1
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i]!
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife)
      ctx.fillStyle = p.color
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
    }
    ctx.globalAlpha = 1
  }

  ctx.restore()
  ctx.restore()
}

function tick(now: number) {
  if (!lastTime) lastTime = now
  const dt = Math.min(0.05, (now - lastTime) / 1000)
  lastTime = now

  updatePhysics(dt)
  render()

  rafId = requestAnimationFrame(tick)
}

function startLoop() {
  if (rafId !== null) return
  lastTime = performance.now()
  rafId = requestAnimationFrame(tick)
}

function stopLoop() {
  if (rafId === null) return
  cancelAnimationFrame(rafId)
  rafId = null
}

function handleVisibilityChange() {
  if (document.hidden) {
    stopLoop()
  } else {
    startLoop()
  }
}

function resizeCanvas() {
  const container = containerRef.value
  const canvas = canvasRef.value
  if (!container || !canvas) return

  const rect = container.getBoundingClientRect()
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  viewW = Math.max(320, rect.width)
  viewH = Math.max(400, rect.height)
  scale = viewH / WORLD_HEIGHT

  canvas.width = Math.round(viewW * dpr)
  canvas.height = Math.round(viewH * dpr)
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
}

onMounted(() => {
  loadRecords()
  preloadZoneBackgrounds()
  preloadHeroSprites()
  resizeCanvas()
  resizeObserver = new ResizeObserver(resizeCanvas)
  if (containerRef.value) {
    resizeObserver.observe(containerRef.value)
  }
  window.addEventListener('keydown', handleKeyDown)
  window.addEventListener('keyup', handleKeyUp)
  document.addEventListener('visibilitychange', handleVisibilityChange)
  if (!document.hidden) startLoop()
})

onUnmounted(() => {
  stopLoop()
  resizeObserver?.disconnect()
  window.removeEventListener('keydown', handleKeyDown)
  window.removeEventListener('keyup', handleKeyUp)
  document.removeEventListener('visibilitychange', handleVisibilityChange)
})
</script>

<template>
  <section
    ref="containerRef"
    class="relative w-full h-[calc(100vh-4rem)] min-h-[520px] max-h-[820px] overflow-hidden select-none border-b border-default bg-default"
  >
    <canvas
      ref="canvasRef"
      class="w-full h-full block cursor-pointer"
      @click="handleCanvasClick"
    />

    <!-- Top-Left HUD: Current Zone & Progress -->
    <div class="pointer-events-none absolute top-4 left-4 right-4 flex items-start justify-between gap-4">
      <div class="pointer-events-auto rounded-xl border border-default bg-default/85 backdrop-blur-md px-3.5 py-2.5 shadow-sm max-w-[240px] sm:max-w-xs">
        <div class="flex items-center justify-between gap-3">
          <span class="flex items-center gap-2 text-xs sm:text-sm font-bold text-highlighted truncate">
            <span
              class="h-2.5 w-2.5 rounded-full shrink-0 ring-1 ring-black/20"
              :style="{ backgroundColor: currentZone.palette.accent }"
            />
            {{ currentZone.label }}
          </span>
          <span class="text-[11px] font-mono font-semibold shrink-0" :style="{ color: currentZone.palette.accent }">
            {{ progressPct }}%
          </span>
        </div>
        <p class="text-[10px] sm:text-[11px] font-mono text-muted mt-0.5">
          {{ currentZone.period }}
        </p>
        <div class="mt-2 h-1.5 w-full rounded-full bg-muted overflow-hidden">
          <div
            class="h-full rounded-full transition-all duration-150"
            :style="{ width: `${progressPct}%`, backgroundColor: currentZone.palette.accent }"
          />
        </div>
      </div>

      <!-- Top-Right HUD: Timer, Collectibles, Mute, Reset, Classic View Toggle -->
      <div class="pointer-events-auto flex flex-wrap items-center justify-end gap-2">
        <div class="inline-flex items-center gap-1.5 rounded-xl border border-default bg-default/85 backdrop-blur-md px-3 py-2 text-xs font-mono font-semibold text-highlighted shadow-sm">
          <UIcon name="i-lucide-timer" class="w-3.5 h-3.5 text-primary" />
          <span>{{ formattedRunTime }}</span>
          <span v-if="formattedBestTime" class="hidden md:inline text-muted font-normal">
            · {{ t('game.best') }} {{ formattedBestTime }}
          </span>
        </div>

        <div class="inline-flex items-center gap-1.5 rounded-xl border border-default bg-default/85 backdrop-blur-md px-3 py-2 text-xs font-mono font-semibold text-highlighted shadow-sm">
          <span class="h-2.5 w-2.5 rounded-full bg-amber-400 ring-1 ring-black/20" />
          <span>{{ collectedCount }} / {{ totalCollectibles }}</span>
          <span class="hidden sm:inline text-muted font-normal">
            {{ t('game.tech_collected') }}
          </span>
        </div>

        <UButton
          color="neutral"
          variant="outline"
          size="sm"
          :icon="isMuted ? 'i-lucide-volume-x' : 'i-lucide-volume-2'"
          :aria-label="isMuted ? t('game.unmute') : t('game.mute')"
          class="bg-default/85 backdrop-blur-md cursor-pointer"
          @click="toggleMute"
        />

        <UButton
          color="neutral"
          variant="outline"
          size="sm"
          icon="i-lucide-rotate-ccw"
          :aria-label="t('game.reset')"
          class="bg-default/85 backdrop-blur-md cursor-pointer"
          @click="resetGame"
        />

        <UButton
          color="primary"
          variant="solid"
          size="sm"
          icon="i-lucide-layout-list"
          class="cursor-pointer shadow-sm"
          @click="emit('switch-to-classic')"
        >
          {{ t('game.mode_classic') }}
        </UButton>
      </div>
    </div>

    <!-- Contextual Inspect Prompt -->
    <div
      v-if="nearbyMilestone && !isMilestoneOpen && !isSummitOpen"
      class="absolute bottom-20 left-1/2 -translate-x-1/2 z-10"
    >
      <UButton
        color="primary"
        variant="solid"
        size="sm"
        icon="i-lucide-info"
        class="shadow-lg cursor-pointer rounded-full"
        @click="openMilestone(nearbyMilestone)"
      >
        {{ nearbyMilestone.title }} · {{ t('game.inspect_prompt') }}
      </UButton>
    </div>

    <!-- Bottom Controls Legend (Desktop) -->
    <div class="pointer-events-none hidden sm:flex items-center gap-4 absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-default bg-default/85 backdrop-blur-md px-4 py-1.5 text-[11px] font-mono text-muted shadow-xs">
      <span><strong class="text-highlighted">← → / WASD / ZQSD</strong> {{ t('game.controls_move') }}</span>
      <span>·</span>
      <span><strong class="text-highlighted">Space</strong> {{ t('game.controls_jump') }}</span>
      <span>·</span>
      <span><strong class="text-highlighted">E</strong> {{ t('game.controls_inspect') }}</span>
    </div>

    <!-- Touch Controls (Mobile / Tablet) -->
    <div class="sm:hidden absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
      <div class="flex items-center gap-2 pointer-events-auto">
        <button
          type="button"
          aria-label="Move Left"
          class="h-12 w-12 rounded-2xl border border-default bg-default/85 backdrop-blur-md flex items-center justify-center text-highlighted shadow-md active:scale-95"
          @pointerdown.prevent="touch.left = true"
          @pointerup="touch.left = false"
          @pointercancel="touch.left = false"
          @pointerleave="touch.left = false"
        >
          <UIcon name="i-lucide-arrow-left" class="w-5 h-5" />
        </button>
        <button
          type="button"
          aria-label="Move Right"
          class="h-12 w-12 rounded-2xl border border-default bg-default/85 backdrop-blur-md flex items-center justify-center text-highlighted shadow-md active:scale-95"
          @pointerdown.prevent="touch.right = true"
          @pointerup="touch.right = false"
          @pointercancel="touch.right = false"
          @pointerleave="touch.right = false"
        >
          <UIcon name="i-lucide-arrow-right" class="w-5 h-5" />
        </button>
      </div>

      <button
        type="button"
        aria-label="Jump"
        class="pointer-events-auto h-12 px-5 rounded-2xl bg-primary text-inverted font-mono text-xs font-bold shadow-md active:scale-95 flex items-center gap-1.5"
        @pointerdown.prevent="triggerJump"
      >
        <UIcon name="i-lucide-arrow-up" class="w-4 h-4" />
        {{ t('game.controls_jump') }}
      </button>
    </div>

    <!-- Milestone Detail Modal -->
    <UModal
      v-model:open="isMilestoneOpen"
      :title="selectedMilestone?.kind === 'studies' ? t('about.education_degree') : (selectedExperience ? t(selectedExperience.roleKey) : selectedMilestone?.title || '')"
      :description="selectedMilestone?.kind === 'studies' ? t('about.education_school') : (selectedExperience?.company || selectedMilestone?.subtitle || '')"
    >
      <template #content>
        <div v-if="selectedMilestone" class="p-6 space-y-5">
          <template v-if="selectedMilestone.kind === 'studies'">
            <div class="flex items-center gap-2 text-xs font-mono text-primary font-semibold">
              <UIcon name="i-lucide-graduation-cap" class="w-4 h-4" />
              <span>{{ t('game.studies_title') }} · {{ selectedMilestone.period }}</span>
            </div>
            <p class="text-sm text-highlighted leading-relaxed">
              {{ t('about.education_thesis') }}
            </p>
            <p class="text-xs text-muted leading-relaxed">
              {{ t('about.p1') }}
            </p>
          </template>

          <template v-else-if="selectedExperience">
            <div class="flex flex-wrap items-center gap-3 text-xs font-mono text-muted">
              <span class="flex items-center gap-1 text-primary font-semibold">
                <UIcon name="i-lucide-calendar" class="w-3.5 h-3.5" />
                {{ selectedExperience.period }}
              </span>
              <span class="flex items-center gap-1">
                <UIcon name="i-lucide-map-pin" class="w-3.5 h-3.5" />
                {{ selectedExperience.location }}
              </span>
            </div>

            <p class="text-sm text-highlighted leading-relaxed">
              {{ t(selectedExperience.descriptionKey) }}
            </p>

            <div class="space-y-2">
              <h4 class="text-xs font-mono uppercase tracking-wider font-semibold text-muted">
                {{ t('game.achievements_label') }}
              </h4>
              <ul class="space-y-1.5">
                <li
                  v-for="achKey in selectedExperience.achievementsKeys"
                  :key="achKey"
                  class="flex items-start gap-2 text-xs text-muted leading-relaxed"
                >
                  <UIcon name="i-lucide-check-circle-2" class="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>{{ t(achKey) }}</span>
                </li>
              </ul>
            </div>

            <div class="space-y-2">
              <h4 class="text-xs font-mono uppercase tracking-wider font-semibold text-muted">
                {{ t('game.technologies_label') }}
              </h4>
              <div class="flex flex-wrap gap-1.5">
                <UBadge
                  v-for="tech in selectedExperience.technologies"
                  :key="tech"
                  color="primary"
                  variant="subtle"
                  size="sm"
                  class="font-mono text-[11px]"
                >
                  {{ tech }}
                </UBadge>
              </div>
            </div>
          </template>

          <div class="flex justify-end pt-3 border-t border-default">
            <UButton
              color="neutral"
              variant="ghost"
              size="sm"
              class="cursor-pointer"
              @click="isMilestoneOpen = false"
            >
              {{ t('game.close') }}
            </UButton>
          </div>
        </div>
      </template>
    </UModal>

    <!-- Summit Victory Modal -->
    <UModal
      v-model:open="isSummitOpen"
      :title="t('game.summit_title')"
      :description="`${collectedCount} / ${totalCollectibles} ${t('game.tech_collected')}`"
    >
      <template #content>
        <div class="p-6 space-y-5 text-center">
          <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <UIcon name="i-lucide-check-circle-2" class="w-8 h-8" />
          </div>
          <p class="text-sm text-highlighted leading-relaxed">
            {{ t('game.summit_desc') }}
          </p>
          <div class="flex flex-wrap items-center justify-center gap-2 text-xs font-mono">
            <UBadge color="primary" variant="subtle" size="md" class="gap-1">
              <UIcon name="i-lucide-timer" class="w-3.5 h-3.5" />
              <span>{{ formattedRunTime }}</span>
            </UBadge>
            <UBadge v-if="isNewBestTime" color="success" variant="solid" size="md" class="gap-1">
              <UIcon name="i-lucide-trophy" class="w-3.5 h-3.5" />
              <span>{{ t('game.new_best') }}</span>
            </UBadge>
            <UBadge v-else-if="formattedBestTime" color="neutral" variant="subtle" size="md">
              {{ t('game.best') }}: {{ formattedBestTime }}
            </UBadge>
            <UBadge v-if="bestScore > 0" color="neutral" variant="subtle" size="md">
              {{ t('game.best_score') }}: {{ bestScore }} / {{ totalCollectibles }}
            </UBadge>
          </div>
          <div class="flex flex-wrap items-center justify-center gap-2 pt-2">
            <UButton
              color="primary"
              variant="solid"
              size="sm"
              icon="i-lucide-arrow-right"
              trailing
              :to="localePath('/projects')"
            >
              {{ t('game.summit_cta_projects') }}
            </UButton>
            <UButton
              color="neutral"
              variant="outline"
              size="sm"
              icon="i-lucide-layout-list"
              class="cursor-pointer"
              @click="isSummitOpen = false; emit('switch-to-classic')"
            >
              {{ t('game.summit_cta_classic') }}
            </UButton>
            <UButton
              color="neutral"
              variant="ghost"
              size="sm"
              icon="i-lucide-rotate-ccw"
              class="cursor-pointer"
              @click="resetGame"
            >
              {{ t('game.summit_replay') }}
            </UButton>
          </div>
        </div>
      </template>
    </UModal>
  </section>
</template>
