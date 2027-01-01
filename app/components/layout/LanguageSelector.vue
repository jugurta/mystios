<script setup lang="ts">
import LocaleFlag from '~/components/common/LocaleFlag.vue'

const { locale, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const router = useRouter()

const items = computed(() => [
  [
    {
      label: 'English',
      icon: locale.value === 'en' ? 'i-lucide-check' : undefined,
      onSelect: () => {
        const path = switchLocalePath('en')
        if (path) router.push(path)
      }
    },
    {
      label: 'Français',
      icon: locale.value === 'fr' ? 'i-lucide-check' : undefined,
      onSelect: () => {
        const path = switchLocalePath('fr')
        if (path) router.push(path)
      }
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
      class="font-semibold text-xs tracking-wider cursor-pointer uppercase"
      :aria-label="`${t('nav.switch_lang')} ${locale}`"
    >
      <LocaleFlag :locale="locale" class="mr-1.5" />
      {{ locale }}
    </UButton>
  </UDropdownMenu>
</template>
