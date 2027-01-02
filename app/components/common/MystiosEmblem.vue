<script setup lang="ts">
import { isLightHexColor } from '~/composables/useThemeCustomizer'

withDefaults(defineProps<{
  animated?: boolean
}>(), {
  animated: true
})

const uid = useId()
const auraGradId = computed(() => `mystios-aura-${uid}`)
const visorCoreGradId = computed(() => `mystios-visor-core-${uid}`)

const { currentBackground, isCustomBackground } = useThemeCustomizer()

const customSurfaceMode = computed<'light' | 'dark' | null>(() => {
  if (!isCustomBackground.value) return null
  return isLightHexColor(currentBackground.value) ? 'light' : 'dark'
})
</script>

<template>
  <div
    :class="[
      'relative w-full aspect-[760/685] select-none flex items-center justify-center',
      animated ? 'anim-float' : ''
    ]"
  >
    <!-- Layer 1: Radiant Theme-Colored Aura Emanating from Behind the Spartan Helmet -->
    <svg
      viewBox="0 0 760 685"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 h-full w-full anim-helmet-glow"
    >
      <defs>
        <radialGradient :id="auraGradId" cx="50%" cy="51%" r="36%">
          <stop offset="0%" stop-color="var(--ui-primary)" stop-opacity="0.72" />
          <stop offset="45%" stop-color="var(--ui-primary)" stop-opacity="0.28" />
          <stop offset="100%" stop-color="var(--ui-primary)" stop-opacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="380" cy="350" rx="225" ry="205" :fill="`url(#${auraGradId})`" />
    </svg>

    <!-- Layer 2: Optimized WebP MYSTIOS Emblem (Black for Light Mode, White for Dark Mode) -->
    <img
      v-if="customSurfaceMode === 'light'"
      src="/images/mystios-logo-black.webp"
      alt="MYSTIOS Logo"
      width="460"
      height="415"
      fetchpriority="high"
      decoding="sync"
      class="relative z-10 h-full w-full object-contain"
    >
    <img
      v-else-if="customSurfaceMode === 'dark'"
      src="/images/mystios-logo-white.webp"
      alt="MYSTIOS Logo"
      width="460"
      height="413"
      fetchpriority="high"
      decoding="sync"
      class="relative z-10 h-full w-full object-contain"
    >
    <template v-else>
      <img
        src="/images/mystios-logo-black.webp"
        alt="MYSTIOS Logo"
        width="460"
        height="415"
        fetchpriority="high"
        decoding="sync"
        class="relative z-10 h-full w-full object-contain block dark:hidden"
      >
      <img
        src="/images/mystios-logo-white.webp"
        alt="MYSTIOS Logo"
        width="460"
        height="413"
        fetchpriority="high"
        decoding="sync"
        class="relative z-10 h-full w-full object-contain hidden dark:block"
      >
    </template>

    <!-- Layer 3: Lightweight Glowing Eyes & Visor Light (GPU-composited opacity only) -->
    <svg
      viewBox="0 0 760 685"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 z-20 h-full w-full anim-helmet-glow"
    >
      <defs>
        <radialGradient :id="visorCoreGradId" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stop-color="var(--ui-primary)" stop-opacity="0.9" />
          <stop offset="55%" stop-color="var(--ui-primary)" stop-opacity="0.35" />
          <stop offset="100%" stop-color="var(--ui-primary)" stop-opacity="0" />
        </radialGradient>
      </defs>

      <!-- Soft Visor Glow Spill -->
      <ellipse cx="380" cy="370" rx="92" ry="70" :fill="`url(#${visorCoreGradId})`" opacity="0.58" />

      <!-- Glowing Left & Right Spartan Eyes + Lower Visor Core -->
      <g>
        <path
          d="M 317 325 L 366 341 L 365 354 L 326 347 L 318 335 Z"
          fill="var(--ui-primary)"
          fill-opacity="0.95"
        />
        <path
          d="M 326 332 L 361 343 L 360 349 L 331 343 Z"
          fill="#ffffff"
          fill-opacity="0.6"
        />
        <path
          d="M 443 325 L 394 341 L 395 354 L 434 347 L 442 335 Z"
          fill="var(--ui-primary)"
          fill-opacity="0.95"
        />
        <path
          d="M 434 332 L 399 343 L 400 349 L 429 343 Z"
          fill="#ffffff"
          fill-opacity="0.6"
        />
        <path
          d="M 366 398 L 394 398 L 391 446 L 380 452 L 369 446 Z"
          fill="var(--ui-primary)"
          fill-opacity="0.5"
        />
      </g>
    </svg>
  </div>
</template>
