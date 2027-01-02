<script setup lang="ts">
import { isLightHexColor } from '~/composables/useThemeCustomizer'

withDefaults(defineProps<{
  animated?: boolean
}>(), {
  animated: true
})

const uid = useId()
const auraGradId = computed(() => `mystios-aura-${uid}`)
const eyeGlowFilterId = computed(() => `mystios-eye-glow-${uid}`)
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

    <!-- Layer 2: Faithful Vector-Traced MYSTIOS SVG (Black for Light Mode, White for Dark Mode) -->
    <img
      v-if="customSurfaceMode === 'light'"
      src="/images/mystios-logo-black.svg"
      alt="MYSTIOS Logo"
      width="760"
      height="685"
      fetchpriority="high"
      class="relative z-10 h-full w-full object-contain drop-shadow-[0_6px_16px_color-mix(in_srgb,var(--ui-primary)_22%,transparent)]"
    >
    <img
      v-else-if="customSurfaceMode === 'dark'"
      src="/images/mystios-logo-white.svg"
      alt="MYSTIOS Logo"
      width="760"
      height="682"
      fetchpriority="high"
      class="relative z-10 h-full w-full object-contain drop-shadow-[0_0_18px_color-mix(in_srgb,var(--ui-primary)_42%,transparent)]"
    >
    <template v-else>
      <img
        src="/images/mystios-logo-black.svg"
        alt="MYSTIOS Logo"
        width="760"
        height="685"
        fetchpriority="high"
        class="relative z-10 h-full w-full object-contain block dark:hidden drop-shadow-[0_6px_16px_color-mix(in_srgb,var(--ui-primary)_22%,transparent)]"
      >
      <img
        src="/images/mystios-logo-white.svg"
        alt="MYSTIOS Logo"
        width="760"
        height="682"
        fetchpriority="high"
        class="relative z-10 h-full w-full object-contain hidden dark:block drop-shadow-[0_0_18px_color-mix(in_srgb,var(--ui-primary)_42%,transparent)]"
      >
    </template>

    <!-- Layer 3: Precision-Aligned Glowing Eyes & Visor Light Matching User's Accent Color -->
    <svg
      viewBox="0 0 760 685"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 z-20 h-full w-full anim-helmet-glow"
    >
      <defs>
        <filter :id="eyeGlowFilterId" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="11" result="wideBlur" />
          <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="tightBlur" />
          <feMerge>
            <feMergeNode in="wideBlur" />
            <feMergeNode in="tightBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient :id="visorCoreGradId" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stop-color="var(--ui-primary)" stop-opacity="0.9" />
          <stop offset="55%" stop-color="var(--ui-primary)" stop-opacity="0.35" />
          <stop offset="100%" stop-color="var(--ui-primary)" stop-opacity="0" />
        </radialGradient>
      </defs>

      <!-- Soft Visor Glow Spill -->
      <ellipse cx="380" cy="370" rx="88" ry="66" :fill="`url(#${visorCoreGradId})`" opacity="0.52" />

      <!-- Glowing Left & Right Spartan Eyes + Lower Visor Core -->
      <g :filter="`url(#${eyeGlowFilterId})`">
        <!-- Left Eye -->
        <path
          d="M 317 325 L 366 341 L 365 354 L 326 347 L 318 335 Z"
          fill="var(--ui-primary)"
          fill-opacity="0.92"
        />
        <!-- Left Eye Hot Inner Specular -->
        <path
          d="M 326 332 L 361 343 L 360 349 L 331 343 Z"
          fill="#ffffff"
          fill-opacity="0.55"
        />

        <!-- Right Eye -->
        <path
          d="M 443 325 L 394 341 L 395 354 L 434 347 L 442 335 Z"
          fill="var(--ui-primary)"
          fill-opacity="0.92"
        />
        <!-- Right Eye Hot Inner Specular -->
        <path
          d="M 434 332 L 399 343 L 400 349 L 429 343 Z"
          fill="#ffffff"
          fill-opacity="0.55"
        />

        <!-- Subtle T-Visor Throat Glow -->
        <path
          d="M 366 398 L 394 398 L 391 446 L 380 452 L 369 446 Z"
          fill="var(--ui-primary)"
          fill-opacity="0.48"
        />
      </g>
    </svg>
  </div>
</template>
