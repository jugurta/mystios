<script setup lang="ts">
defineProps<{
  embedded?: boolean
}>()
</script>

<template>
  <div v-if="embedded">
    <slot />
  </div>
  <UContainer v-else>
    <slot />
  </UContainer>
</template>
