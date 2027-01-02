<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { isCompany } = useSiteMode()

const isHiddenRoute = computed(() =>
  route.path.endsWith('/game') || route.path.endsWith('/ai')
)

const items = computed(() => {
  if (isCompany.value) {
    return [
      { id: 'home', label: t('nav.home'), icon: 'i-lucide-home', to: localePath('/') },
      { id: 'services', label: t('nav.services'), icon: 'i-lucide-sparkles', to: localePath('/services') },
      { id: 'projects', label: t('nav.projects'), icon: 'i-lucide-folder-kanban', to: localePath('/projects') },
      { id: 'skills', label: t('nav.skills'), icon: 'i-lucide-award', to: localePath('/skills') },
      { id: 'contact', label: t('nav.contact'), icon: 'i-lucide-mail', to: localePath('/contact') }
    ]
  }

  return [
    { id: 'home', label: t('nav.home'), icon: 'i-lucide-home', to: localePath('/developer') },
    { id: 'experience', label: t('nav.career'), icon: 'i-lucide-briefcase', to: localePath('/experience') },
    { id: 'projects', label: t('nav.projects'), icon: 'i-lucide-folder-kanban', to: localePath('/projects') },
    { id: 'skills', label: t('nav.skills'), icon: 'i-lucide-award', to: localePath('/skills') },
    { id: 'contact', label: t('nav.contact'), icon: 'i-lucide-mail', to: localePath({ path: '/contact', query: { mode: 'developer' } }) }
  ]
})

function isActive(id: string): boolean {
  const path = route.path
  const homePath = localePath('/')
  if (id === 'home') {
    return path === homePath || path === `${homePath}/` || path.endsWith('/company') || path.endsWith('/developer')
  }
  return path.endsWith(`/${id}`)
}
</script>

<template>
  <nav
    v-if="!isHiddenRoute"
    :aria-label="t('nav.mobile_bottom_nav')"
    data-testid="mobile-bottom-nav"
    class="lg:hidden print:hidden fixed bottom-0 inset-x-0 z-40 border-t border-default/80 bg-default/92 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]"
  >
    <div class="grid grid-cols-5 h-14 max-w-lg mx-auto px-1">
      <NuxtLink
        v-for="item in items"
        :key="item.id"
        :to="item.to"
        :aria-current="isActive(item.id) ? 'page' : undefined"
        class="flex flex-col items-center justify-center gap-0.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        :class="isActive(item.id) ? 'text-primary font-semibold' : 'text-muted hover:text-highlighted'"
      >
        <span
          class="flex h-7 w-10 items-center justify-center rounded-full transition-colors"
          :class="isActive(item.id) ? 'bg-primary/12' : ''"
        >
          <UIcon :name="item.icon" class="w-4 h-4" />
        </span>
        <span class="text-[10px] leading-none truncate max-w-full px-1">
          {{ item.label }}
        </span>
      </NuxtLink>
    </div>
  </nav>
</template>
