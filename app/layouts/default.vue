<script setup lang="ts">
import AppHeader from '~/components/layout/AppHeader.vue'
import AppFooter from '~/components/layout/AppFooter.vue'
import FloatingAssistant from '~/components/ai/FloatingAssistant.vue'

const CommandPalette = defineAsyncComponent(() => import('~/components/layout/CommandPalette.vue'))
const isCommandOpen = useState<boolean>('command-palette-open', () => false)

function handleCommandShortcut(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    isCommandOpen.value = !isCommandOpen.value
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleCommandShortcut)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleCommandShortcut)
})
</script>

<template>
  <div class="min-h-screen flex flex-col bg-default text-default selection:bg-primary/20 selection:text-primary transition-colors duration-200">
    <AppHeader />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />
    <ClientOnly>
      <CommandPalette v-if="isCommandOpen" />
      <div class="print:hidden">
        <FloatingAssistant />
      </div>
    </ClientOnly>
  </div>
</template>
