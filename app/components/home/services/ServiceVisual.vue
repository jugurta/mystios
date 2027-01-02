<script setup lang="ts">
import type { ServiceId } from '~/data/company'
import WebAppServiceVisual from '~/components/home/services/WebAppServiceVisual.vue'
import AndroidServiceVisual from '~/components/home/services/AndroidServiceVisual.vue'
import DomoticsServiceVisual from '~/components/home/services/DomoticsServiceVisual.vue'
import AiServiceVisual from '~/components/home/services/AiServiceVisual.vue'
import DeploymentServiceVisual from '~/components/home/services/DeploymentServiceVisual.vue'
import CloudServiceVisual from '~/components/home/services/CloudServiceVisual.vue'
import ArchitectureServiceVisual from '~/components/home/services/ArchitectureServiceVisual.vue'

defineProps<{
  serviceId: ServiceId | 'android' | 'domotics'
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
    <div class="absolute -top-10 -right-10 h-32 w-32 rounded-full pointer-events-none [background:radial-gradient(closest-side,color-mix(in_srgb,var(--ui-primary)_18%,transparent),transparent)]" />
    <div class="absolute -bottom-8 -left-8 h-24 w-24 rounded-full pointer-events-none [background:radial-gradient(closest-side,color-mix(in_srgb,var(--ui-primary)_14%,transparent),transparent)]" />

    <WebAppServiceVisual v-if="serviceId === 'web'" />
    <AndroidServiceVisual v-else-if="serviceId === 'mobile' || serviceId === 'android'" />
    <AiServiceVisual v-else-if="serviceId === 'ai'" />
    <DeploymentServiceVisual v-else-if="serviceId === 'deployment'" />
    <CloudServiceVisual v-else-if="serviceId === 'cloud'" />
    <ArchitectureServiceVisual v-else-if="serviceId === 'architecture'" />
    <DomoticsServiceVisual v-else />
  </div>
</template>
