<script setup lang="ts">
import { isLightHexColor } from '~/composables/useThemeCustomizer'

withDefaults(defineProps<{
  size?: 'sm' | 'md' | 'lg'
}>(), {
  size: 'md'
})

const { currentBackground, isCustomBackground } = useThemeCustomizer()

const customSurfaceMode = computed<'light' | 'dark' | null>(() => {
  if (!isCustomBackground.value) return null
  return isLightHexColor(currentBackground.value) ? 'light' : 'dark'
})
</script>

<template>
  <div
    :class="[
      'relative flex items-center justify-center rounded-xl border border-default bg-muted/80 transition-all duration-200 group-hover:border-primary group-hover:shadow-sm group-hover:shadow-primary/25 shrink-0',
      size === 'sm' ? 'h-8 w-8 p-1' : size === 'lg' ? 'h-11 w-11 p-1' : 'h-9 w-9 p-1'
    ]"
  >
    <!-- Soft primary helmet aura inside compact mark -->
    <span
      aria-hidden="true"
      class="pointer-events-none absolute inset-1.5 rounded-full bg-primary/35 blur-xs"
    />

    <img
      v-if="customSurfaceMode === 'light'"
      src="/images/mystios-mark-black.webp"
      alt="MYSTIOS"
      width="40"
      height="36"
      decoding="async"
      class="relative z-10 h-full w-full object-contain"
    >
    <img
      v-else-if="customSurfaceMode === 'dark'"
      src="/images/mystios-mark-white.webp"
      alt="MYSTIOS"
      width="40"
      height="36"
      decoding="async"
      class="relative z-10 h-full w-full object-contain"
    >
    <template v-else>
      <img
        src="/images/mystios-mark-black.webp"
        alt="MYSTIOS"
        width="40"
        height="36"
        decoding="async"
        class="relative z-10 h-full w-full object-contain block dark:hidden"
      >
      <img
        src="/images/mystios-mark-white.webp"
        alt="MYSTIOS"
        width="40"
        height="36"
        decoding="async"
        class="relative z-10 h-full w-full object-contain hidden dark:block"
      >
    </template>
    <span class="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-default z-20" />
  </div>
</template>
