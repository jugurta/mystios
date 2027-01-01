<script setup lang="ts">
defineProps<{
  locale: string
}>()
</script>

<template>
  <!-- UK Flag -->
  <svg
    v-if="locale === 'en'"
    viewBox="0 0 60 36"
    class="w-4 h-3 rounded-[2px] shrink-0 overflow-hidden ring-1 ring-black/10"
    aria-hidden="true"
  >
    <rect width="60" height="36" fill="#012169" />
    <path d="M0 0L60 36M60 0L0 36" stroke="#fff" stroke-width="7" />
    <path d="M0 0L60 36M60 0L0 36" stroke="#C8102E" stroke-width="4" />
    <path d="M30 0V36M0 18H60" stroke="#fff" stroke-width="10" />
    <path d="M30 0V36M0 18H60" stroke="#C8102E" stroke-width="6" />
  </svg>
  <!-- France Flag -->
  <svg
    v-else
    viewBox="0 0 60 36"
    class="w-4 h-3 rounded-[2px] shrink-0 overflow-hidden ring-1 ring-black/10"
    aria-hidden="true"
  >
    <rect width="20" height="36" x="0" fill="#002395" />
    <rect width="20" height="36" x="20" fill="#fff" />
    <rect width="20" height="36" x="40" fill="#ED2939" />
  </svg>
</template>
