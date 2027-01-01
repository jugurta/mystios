<script setup lang="ts">
import WebAppServiceVisual from '~/components/home/services/WebAppServiceVisual.vue'
import AndroidServiceVisual from '~/components/home/services/AndroidServiceVisual.vue'
import DomoticsServiceVisual from '~/components/home/services/DomoticsServiceVisual.vue'

defineProps<{
  serviceId: 'web' | 'android' | 'domotics'
  title: string
}>()
</script>

<template>
  <div
    role="img"
    :aria-label="title"
    class="relative overflow-hidden rounded-[0.875rem] aspect-[16/9] border border-default/60 bg-gradient-to-br from-muted/50 via-default to-primary/10 dark:from-muted/30 dark:via-default/80 dark:to-primary/15 select-none"
  >
    <div class="absolute inset-0 bg-dot-grid opacity-30 text-muted pointer-events-none" />
    <div class="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-primary/15 blur-3xl pointer-events-none" />
    <div class="absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl pointer-events-none" />

    <WebAppServiceVisual v-if="serviceId === 'web'" />
    <AndroidServiceVisual v-else-if="serviceId === 'android'" />
    <DomoticsServiceVisual v-else />
  </div>
</template>
