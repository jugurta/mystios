<script setup lang="ts">
const isOpen = useState<boolean>('command-palette-open', () => false)

const { t, locale, setLocale } = useI18n()
const localePath = useLocalePath()
const colorMode = useColorMode()

function runAndClose(action: () => void) {
  isOpen.value = false
  action()
}

const groups = computed(() => [
  {
    id: 'navigation',
    label: t('command.group_navigation'),
    items: [
      {
        label: t('nav.home'),
        icon: 'i-lucide-arrow-up',
        onSelect: () => runAndClose(() => navigateTo(localePath('/')))
      },
      {
        label: t('nav.about'),
        icon: 'i-lucide-info',
        onSelect: () => runAndClose(() => navigateTo(localePath({ path: '/', hash: '#about' })))
      },
      {
        label: t('nav.experience'),
        icon: 'i-lucide-layout-list',
        onSelect: () => runAndClose(() => navigateTo(localePath({ path: '/', hash: '#experience' })))
      },
      {
        label: t('nav.projects'),
        icon: 'i-lucide-layers',
        onSelect: () => runAndClose(() => navigateTo(localePath('/projects')))
      },
      {
        label: t('nav.skills'),
        icon: 'i-lucide-code-2',
        onSelect: () => runAndClose(() => navigateTo(localePath({ path: '/', hash: '#skills' })))
      },
      {
        label: t('nav.certifications'),
        icon: 'i-lucide-shield-check',
        onSelect: () => runAndClose(() => navigateTo(localePath({ path: '/', hash: '#certifications' })))
      },
      {
        label: t('nav.articles'),
        icon: 'i-simple-icons-medium',
        onSelect: () => runAndClose(() => navigateTo(localePath({ path: '/', hash: '#articles' })))
      },
      {
        label: t('nav.contact'),
        icon: 'i-lucide-mail',
        onSelect: () => runAndClose(() => navigateTo(localePath({ path: '/', hash: '#contact' })))
      }
    ]
  },
  {
    id: 'modes',
    label: t('command.group_modes'),
    items: [
      {
        label: t('nav.ai_mode'),
        icon: 'i-lucide-sparkles',
        onSelect: () => runAndClose(() => navigateTo(localePath('/ai')))
      },
      {
        label: t('nav.game_experience'),
        icon: 'i-lucide-gamepad-2',
        onSelect: () => runAndClose(() => navigateTo(localePath('/game')))
      },
      {
        label: t('cv.title'),
        icon: 'i-lucide-file-text',
        onSelect: () => runAndClose(() => navigateTo(localePath('/cv')))
      },
      {
        label: t('arch.title'),
        icon: 'i-lucide-layers',
        onSelect: () => runAndClose(() => navigateTo(localePath('/architecture')))
      }
    ]
  },
  {
    id: 'preferences',
    label: t('command.group_preferences'),
    items: [
      {
        label: locale.value === 'en' ? t('command.switch_to_fr') : t('command.switch_to_en'),
        icon: 'i-lucide-languages',
        onSelect: () => runAndClose(() => setLocale(locale.value === 'en' ? 'fr' : 'en'))
      },
      {
        label: t('command.theme_light'),
        icon: 'i-lucide-sun',
        onSelect: () => runAndClose(() => { colorMode.preference = 'light' })
      },
      {
        label: t('command.theme_dark'),
        icon: 'i-lucide-moon',
        onSelect: () => runAndClose(() => { colorMode.preference = 'dark' })
      }
    ]
  }
])

function handleKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    isOpen.value = !isOpen.value
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <UModal v-model:open="isOpen" :ui="{ content: 'sm:max-w-xl p-0 overflow-hidden' }">
    <template #content>
      <UCommandPalette
        :groups="groups"
        :placeholder="t('command.placeholder')"
        :empty-state="{ label: t('command.empty') }"
        close
        class="h-96"
        @update:open="isOpen = $event"
      />
    </template>
  </UModal>
</template>
