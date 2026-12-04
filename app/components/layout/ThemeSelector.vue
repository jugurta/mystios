<script setup lang="ts">
const { t } = useI18n()
const { colorMode, setMode } = useThemeCustomizer()

const currentIcon = computed(() => {
  if (colorMode.value === 'dark') return 'i-lucide-moon'
  if (colorMode.value === 'light') return 'i-lucide-sun'
  return 'i-lucide-monitor'
})

const items = computed(() => [
  [
    {
      label: t('nav.light'),
      icon: 'i-lucide-sun',
      onSelect: () => setMode('light')
    },
    {
      label: t('nav.dark'),
      icon: 'i-lucide-moon',
      onSelect: () => setMode('dark')
    },
    {
      label: t('nav.system'),
      icon: 'i-lucide-monitor',
      onSelect: () => setMode('system')
    }
  ]
])
</script>

<template>
  <UDropdownMenu :items="items">
    <UButton
      color="neutral"
      variant="ghost"
      size="sm"
      :icon="currentIcon"
      :aria-label="t('nav.theme')"
      class="cursor-pointer"
    />
  </UDropdownMenu>
</template>
