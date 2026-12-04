<script setup lang="ts">
defineProps<{
  badge?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}>()
</script>

<template>
  <div :class="['space-y-3 mb-12', align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl']">
    <div v-if="badge" :class="['inline-flex items-center gap-1.5', align === 'center' ? 'justify-center' : '']">
      <UBadge
        color="primary"
        variant="subtle"
        size="md"
        class="font-mono text-xs uppercase tracking-wider font-semibold rounded-full px-3 py-1"
      >
        <span class="w-1.5 h-1.5 rounded-full bg-primary inline-block mr-1" />
        {{ badge }}
      </UBadge>
    </div>

    <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-highlighted">
      {{ title }}
    </h2>

    <p v-if="subtitle" class="text-sm sm:text-base text-muted leading-relaxed">
      {{ subtitle }}
    </p>
  </div>
</template>
