<script setup lang="ts">
import AppHeader from '~/components/layout/AppHeader.vue'
import AppFooter from '~/components/layout/AppFooter.vue'
import FloatingAssistant from '~/components/ai/FloatingAssistant.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-default text-default selection:bg-primary/20 selection:text-primary transition-colors duration-200">
    <AppHeader />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />
    <ClientOnly>
      <FloatingAssistant />
    </ClientOnly>
  </div>
</template>
