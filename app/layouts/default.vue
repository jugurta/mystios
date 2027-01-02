<script setup lang="ts">
import AppHeader from '~/components/layout/AppHeader.vue'
import AppFooter from '~/components/layout/AppFooter.vue'
import MobileBottomNav from '~/components/layout/MobileBottomNav.vue'

const { t } = useI18n()
const CommandPalette = defineAsyncComponent(() => import('~/components/layout/CommandPalette.vue'))
const FloatingAssistant = defineAsyncComponent(() => import('~/components/ai/FloatingAssistant.vue'))
const isCommandOpen = useState<boolean>('command-palette-open', () => false)
const shouldLoadAssistant = ref(false)

let assistantTimer: ReturnType<typeof setTimeout> | null = null
let assistantIdleId: number | null = null

function loadAssistant() {
  if (shouldLoadAssistant.value) return
  shouldLoadAssistant.value = true
  cleanupAssistantTriggers()
}

function cleanupAssistantTriggers() {
  if (assistantTimer !== null) {
    clearTimeout(assistantTimer)
    assistantTimer = null
  }
  if (assistantIdleId !== null && typeof window !== 'undefined' && 'cancelIdleCallback' in window) {
    window.cancelIdleCallback(assistantIdleId)
    assistantIdleId = null
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('pointerdown', loadAssistant)
    window.removeEventListener('keydown', loadAssistant)
    window.removeEventListener('scroll', loadAssistant)
  }
}

function handleCommandShortcut(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    isCommandOpen.value = !isCommandOpen.value
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleCommandShortcut)
  window.addEventListener('pointerdown', loadAssistant, { once: true, passive: true })
  window.addEventListener('keydown', loadAssistant, { once: true, passive: true })
  window.addEventListener('scroll', loadAssistant, { once: true, passive: true })
  if ('requestIdleCallback' in window) {
    assistantIdleId = window.requestIdleCallback(loadAssistant, { timeout: 2500 })
  } else {
    assistantTimer = setTimeout(loadAssistant, 1800)
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleCommandShortcut)
  cleanupAssistantTriggers()
})
</script>

<template>
  <div class="min-h-screen flex flex-col bg-default text-default selection:bg-primary/20 selection:text-primary transition-colors duration-200">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-inverted focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
    >
      {{ t('nav.skip_to_content') }}
    </a>
    <AppHeader />
    <main id="main-content" tabindex="-1" class="flex-1">
      <slot />
    </main>
    <AppFooter />
    <MobileBottomNav />
    <ClientOnly>
      <CommandPalette v-if="isCommandOpen" />
      <div class="print:hidden">
        <FloatingAssistant v-if="shouldLoadAssistant" />
      </div>
    </ClientOnly>
  </div>
</template>
