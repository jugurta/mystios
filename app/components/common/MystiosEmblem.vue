<script setup lang="ts">
import { isLightHexColor } from '~/composables/useThemeCustomizer'

withDefaults(defineProps<{
  animated?: boolean
}>(), {
  animated: true
})

const { currentBackground, isCustomBackground } = useThemeCustomizer()

const customSurfaceMode = computed<'light' | 'dark' | null>(() => {
  if (!isCustomBackground.value) return null
  return isLightHexColor(currentBackground.value) ? 'light' : 'dark'
})
</script>

<template>
  <div :class="['relative flex items-center justify-center select-none', animated ? 'anim-float' : '']">
    <!-- Custom hex background override -->
    <img
      v-if="customSurfaceMode === 'light'"
      src="/images/mystios-logo-black.png"
      alt="MYSTIOS Logo"
      width="760"
      height="685"
      fetchpriority="high"
      class="w-full h-auto object-contain"
    >
    <img
      v-else-if="customSurfaceMode === 'dark'"
      src="/images/mystios-logo-white.png"
      alt="MYSTIOS Logo"
      width="760"
      height="682"
      fetchpriority="high"
      class="w-full h-auto object-contain"
    >
    <!-- Standard Light / Dark mode (SSR-safe, zero flash) -->
    <template v-else>
      <img
        src="/images/mystios-logo-black.png"
        alt="MYSTIOS Logo"
        width="760"
        height="685"
        fetchpriority="high"
        class="w-full h-auto object-contain block dark:hidden"
      >
      <img
        src="/images/mystios-logo-white.png"
        alt="MYSTIOS Logo"
        width="760"
        height="682"
        fetchpriority="high"
        class="w-full h-auto object-contain hidden dark:block"
      >
    </template>
  </div>
</template>
