<script setup lang="ts">
import { companyServicesData } from '~/data/company'

const isOpen = useState<boolean>('command-palette-open', () => false)

const { t, locale, setLocale } = useI18n()
const localePath = useLocalePath()
const colorMode = useColorMode()
const { isCompany, setMode } = useSiteMode()
const { selectOnlyService } = useServiceInquiry()

function runAndClose(action: () => void) {
  isOpen.value = false
  action()
}

const groups = computed(() => [
  {
    id: 'company',
    label: t('command.group_company'),
    items: [
      {
        label: isCompany.value ? t('command.switch_to_developer') : t('command.switch_to_company'),
        icon: isCompany.value ? 'i-lucide-code-2' : 'i-lucide-building-2',
        onSelect: () => runAndClose(() => {
          const next = isCompany.value ? 'developer' : 'company'
          setMode(next)
          navigateTo(localePath(next === 'company' ? '/' : { path: '/', query: { mode: 'developer' } }))
        })
      },
      {
        label: t('nav.company'),
        icon: 'i-lucide-building-2',
        onSelect: () => runAndClose(() => {
          setMode('company')
          navigateTo(localePath('/'))
        })
      },
      {
        label: t('nav.services'),
        icon: 'i-lucide-sparkles',
        onSelect: () => runAndClose(() => navigateTo(localePath('/services')))
      },
      ...companyServicesData.map(service => ({
        label: t(service.titleKey),
        icon: service.icon,
        onSelect: () => runAndClose(() => {
          selectOnlyService(service.id)
          setMode('company')
          navigateTo(localePath({ path: '/company', hash: '#contact' }))
        })
      }))
    ]
  },
  {
    id: 'navigation',
    label: t('command.group_navigation'),
    items: [
      {
        label: t('nav.home'),
        icon: 'i-lucide-arrow-up',
        onSelect: () => runAndClose(() => {
          setMode('company')
          navigateTo(localePath('/'))
        })
      },
      {
        label: t('nav.about'),
        icon: 'i-lucide-info',
        onSelect: () => runAndClose(() => {
          setMode('developer')
          navigateTo(localePath({ path: '/developer', hash: '#about' }))
        })
      },
      {
        label: t('nav.experience'),
        icon: 'i-lucide-layout-list',
        onSelect: () => runAndClose(() => {
          setMode('developer')
          navigateTo(localePath({ path: '/developer', hash: '#experience' }))
        })
      },
      {
        label: t('nav.projects'),
        icon: 'i-lucide-layers',
        onSelect: () => runAndClose(() => navigateTo(localePath('/projects')))
      },
      {
        label: t('nav.skills'),
        icon: 'i-lucide-code-2',
        onSelect: () => runAndClose(() => {
          setMode('developer')
          navigateTo(localePath({ path: '/developer', hash: '#skills' }))
        })
      },
      {
        label: t('nav.certifications'),
        icon: 'i-lucide-shield-check',
        onSelect: () => runAndClose(() => {
          setMode('developer')
          navigateTo(localePath({ path: '/developer', hash: '#certifications' }))
        })
      },
      {
        label: t('nav.articles'),
        icon: 'i-simple-icons-medium',
        onSelect: () => runAndClose(() => {
          setMode('developer')
          navigateTo(localePath({ path: '/developer', hash: '#articles' }))
        })
      },
      {
        label: t('nav.contact'),
        icon: 'i-lucide-mail',
        onSelect: () => runAndClose(() => navigateTo(localePath({ path: isCompany.value ? '/' : '/developer', hash: '#contact' })))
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
