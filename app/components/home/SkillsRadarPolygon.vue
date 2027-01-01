<script setup lang="ts">
interface RadarSkillDef {
  key: string
  ratio: number
  align: 'middle' | 'start' | 'end'
  dx: number
  dy: number
}

const props = withDefaults(defineProps<{
  avatarSrc?: string
  avatarAlt?: string
}>(), {
  avatarSrc: '/images/avatar.webp',
  avatarAlt: 'Jugurtha AIT OUFELLA'
})

const { t } = useI18n()

const showPolygon = ref(true)
const activeIndex = ref<number | null>(null)

// 6 core pillars arranged clockwise starting from top (-90°). No percentages shown.
const skillDefs: RadarSkillDef[] = [
  { key: 'hero.radar.ai_driven', ratio: 0.94, align: 'middle', dx: 0, dy: -28 },
  { key: 'hero.radar.software_eng', ratio: 0.98, align: 'start', dx: 12, dy: -6 },
  { key: 'hero.radar.cloud', ratio: 0.88, align: 'start', dx: 12, dy: 6 },
  { key: 'hero.radar.monitoring', ratio: 0.86, align: 'middle', dx: 0, dy: 20 },
  { key: 'hero.radar.databases', ratio: 0.9, align: 'end', dx: -12, dy: 2 },
  { key: 'hero.radar.team_spirit', ratio: 0.95, align: 'end', dx: -12, dy: -6 }
]

const skills = computed(() =>
  skillDefs.map(def => {
    const raw = t(def.key)
    const lines = raw.split('\n')
    return {
      ...def,
      raw,
      lines
    }
  })
)

const CX = 230
const CY = 200
const MAX_R = 115
const RINGS = [0.35, 0.68, 1]

function getPoint(index: number, radius: number) {
  const angleDeg = -90 + index * 60
  const rad = (angleDeg * Math.PI) / 180
  return {
    x: CX + Math.cos(rad) * radius,
    y: CY + Math.sin(rad) * radius
  }
}

function polygonPoints(scale: number) {
  return skillDefs
    .map((_, i) => {
      const p = getPoint(i, MAX_R * scale)
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`
    })
    .join(' ')
}

const dataPolygonPoints = computed(() =>
  skillDefs
    .map((s, i) => {
      const boost = activeIndex.value === i ? 1.03 : 1
      const p = getPoint(i, MAX_R * Math.min(1, s.ratio * boost))
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`
    })
    .join(' ')
)

const vertexPoints = computed(() =>
  skills.value.map((s, i) => ({
    ...s,
    outer: getPoint(i, MAX_R),
    data: getPoint(i, MAX_R * s.ratio),
    labelPos: getPoint(i, MAX_R + 6)
  }))
)

const ariaSummary = computed(() =>
  skills.value.map(s => s.lines.join(' ')).join(', ')
)
</script>

<template>
  <div class="relative overflow-hidden rounded-xl bg-gradient-to-tr from-muted to-muted/30 aspect-[4/3.6] flex items-center justify-center">
    <!-- Subtle ambient radial glow -->
    <div class="absolute inset-0 bg-radial from-primary/15 via-transparent to-transparent pointer-events-none" />

    <!-- Toggle Button: Switch between Skills Polygon & Full Photo -->
    <button
      type="button"
      class="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-default bg-default/90 backdrop-blur-md px-2.5 py-1 text-[11px] font-mono font-semibold text-highlighted shadow-xs hover:border-primary/60 hover:text-primary transition-colors cursor-pointer"
      :aria-pressed="showPolygon"
      :aria-label="t('hero.radar.toggle_aria')"
      @click="showPolygon = !showPolygon"
    >
      <UIcon :name="showPolygon ? 'i-lucide-layers' : 'i-lucide-sparkles'" class="w-3 h-3 text-primary" />
      <span>{{ showPolygon ? t('hero.radar.hide_polygon') : t('hero.radar.show_polygon') }}</span>
    </button>

    <!-- Superposed Avatar (expands to full photo when polygon is hidden) -->
    <div
      :class="[
        'absolute inset-0 flex items-center justify-center pointer-events-none transition-all duration-300',
        showPolygon ? 'p-12 sm:p-14' : 'p-6'
      ]"
    >
      <img
        :src="props.avatarSrc"
        :alt="props.avatarAlt"
        width="320"
        height="320"
        :class="[
          'object-contain filter drop-shadow-md transition-all duration-300',
          showPolygon
            ? ['w-3/5 h-3/5 rounded-full opacity-95', activeIndex !== null ? 'scale-105' : '']
            : 'w-full h-full hover:scale-105'
        ]"
        loading="eager"
        fetchpriority="high"
        decoding="async"
      />
    </div>

    <!-- Interactive 6-Axis Skills Radar Polygon -->
    <svg
      v-if="showPolygon"
      viewBox="0 0 460 400"
      class="relative z-10 w-full h-full select-none transition-opacity duration-300"
      role="img"
      :aria-label="ariaSummary"
    >
      <!-- Concentric hexagonal grid rings -->
      <polygon
        v-for="ring in RINGS"
        :key="ring"
        :points="polygonPoints(ring)"
        fill="none"
        stroke="currentColor"
        class="text-muted/30"
        stroke-width="1"
        stroke-dasharray="3 3"
      />

      <!-- Radial axes -->
      <line
        v-for="(v, i) in vertexPoints"
        :key="`axis-${i}`"
        :x1="CX"
        :y1="CY"
        :x2="v.outer.x"
        :y2="v.outer.y"
        stroke="currentColor"
        class="text-muted/25"
        stroke-width="1"
      />

      <!-- Filled radar polygon -->
      <polygon
        :points="dataPolygonPoints"
        fill="var(--ui-primary)"
        fill-opacity="0.16"
        stroke="var(--ui-primary)"
        stroke-width="2"
        stroke-linejoin="round"
        class="transition-all duration-300 ease-out"
      />

      <!-- Interactive vertex dots & wrapped multi-line labels -->
      <g
        v-for="(v, i) in vertexPoints"
        :key="v.key"
        tabindex="0"
        :aria-label="v.lines.join(' ')"
        class="cursor-pointer focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--ui-primary)]"
        @mouseenter="activeIndex = i"
        @mouseleave="activeIndex = null"
        @focus="activeIndex = i"
        @blur="activeIndex = null"
      >
        <circle
          :cx="v.data.x"
          :cy="v.data.y"
          :r="activeIndex === i ? 9 : 6"
          fill="var(--ui-primary)"
          fill-opacity="0.22"
          class="transition-all duration-200"
        />
        <circle
          :cx="v.data.x"
          :cy="v.data.y"
          :r="activeIndex === i ? 4.5 : 3.5"
          fill="var(--ui-primary)"
          class="transition-all duration-200"
        />
        <text
          :x="v.labelPos.x + v.dx"
          :y="v.labelPos.y + v.dy"
          :text-anchor="v.align"
          :class="[
            'font-mono text-[11px] font-semibold transition-colors duration-200',
            activeIndex === i ? 'fill-[var(--ui-primary)]' : 'fill-current text-highlighted'
          ]"
        >
          <tspan
            v-for="(line, li) in v.lines"
            :key="li"
            :x="v.labelPos.x + v.dx"
            :dy="li === 0 ? 0 : 13"
          >
            {{ line }}
          </tspan>
        </text>
      </g>
    </svg>
  </div>
</template>
