<script setup lang="ts">
import AppHeader from '~/components/layout/AppHeader.vue'
import AppFooter from '~/components/layout/AppFooter.vue'

const { t } = useI18n()
const CommandPalette = defineAsyncComponent(() => import('~/components/layout/CommandPalette.vue'))
const FloatingAssistant = defineAsyncComponent(() => import('~/components/ai/FloatingAssistant.vue'))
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
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
    >
      {{ t('nav.skip_to_content') }}
    </a>
    <AppHeader />
    <main id="main-content" tabindex="-1" class="flex-1">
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
