<script setup lang="ts">
import BrandMark from '~/components/common/BrandMark.vue'
import type { SiteMode } from '~/composables/useSiteMode'

const { t } = useI18n()
const { mode, setMode } = useSiteMode()
const route = useRoute()
const router = useRouter()
const localePath = useLocalePath()

function selectSide(next: SiteMode) {
  setMode(next)
  const homePath = localePath('/')

  if (next === 'company') {
    if (route.path === homePath) {
      const query = { ...route.query }
      delete query.mode
      router.replace({ query })
    } else if (route.path.endsWith('/developer')) {
      router.push(homePath)
    }
    return
  }

  if (route.path === homePath) {
    router.replace({ query: { ...route.query, mode: 'developer' } })
  } else if (route.path.endsWith('/company')) {
    router.push(localePath({ path: '/', query: { mode: 'developer' } }))
  }
}
</script>

<template>
  <div
    role="group"
    :aria-label="t('mode.switch_aria')"
    class="mb-6 sm:mb-10 grid grid-cols-2 gap-2 sm:gap-3 max-w-3xl"
  >
    <!-- MYSTIOS Company Side (FIRST / LEFT / DEFAULT) -->
    <button
      type="button"
      data-testid="dual-mode-company"
      :aria-pressed="mode === 'company'"
      :class="[
        'group flex items-center gap-2 sm:gap-3.5 rounded-2xl border p-2.5 sm:p-3.5 text-left transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
        mode === 'company'
          ? 'border-primary bg-primary/10 shadow-sm shadow-primary/15 ring-1 ring-primary/25'
          : 'border-default bg-default/75 backdrop-blur-md hover:border-primary/40 hover:bg-muted/40'
      ]"
      @click="selectSide('company')"
    >
      <BrandMark size="sm" class="sm:hidden" />
      <BrandMark size="md" class="hidden sm:inline-flex" />
      <div class="min-w-0 flex-1">
        <div class="flex items-center gap-1.5 sm:gap-2">
          <span class="text-xs sm:text-sm font-bold text-highlighted truncate">
            {{ t('mode.company') }}
          </span>
          <UBadge color="primary" variant="subtle" size="xs" class="hidden sm:inline-flex font-mono text-[9px]">
            STUDIO
          </UBadge>
          <span
            v-if="mode === 'company'"
            class="inline-flex h-2 w-2 shrink-0 rounded-full bg-primary"
          />
        </div>
        <p class="hidden sm:block text-[11px] font-mono text-muted truncate">
          {{ t('mode.company_sub') }}
        </p>
      </div>
      <UIcon
        name="i-lucide-building-2"
        :class="['hidden sm:block w-4 h-4 shrink-0 transition-colors', mode === 'company' ? 'text-primary' : 'text-muted group-hover:text-highlighted']"
      />
    </button>

    <!-- Developer Side (SECOND / RIGHT) -->
    <button
      type="button"
      data-testid="dual-mode-developer"
      :aria-pressed="mode === 'developer'"
      :class="[
        'group flex items-center gap-2 sm:gap-3.5 rounded-2xl border p-2.5 sm:p-3.5 text-left transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
        mode === 'developer'
          ? 'border-primary bg-primary/10 shadow-sm shadow-primary/15 ring-1 ring-primary/25'
          : 'border-default bg-default/75 backdrop-blur-md hover:border-primary/40 hover:bg-muted/40'
      ]"
      @click="selectSide('developer')"
    >
      <div class="relative h-8 w-8 sm:h-10 sm:w-10 shrink-0 rounded-xl overflow-hidden border border-default bg-muted/60">
        <img
          src="/images/avatar-sm.webp"
          alt="Jugurtha AIT OUFELLA"
          width="40"
          height="40"
          decoding="async"
          class="h-full w-full object-cover"
        >
      </div>
      <div class="min-w-0 flex-1">
        <div class="flex items-center gap-1.5 sm:gap-2">
          <span class="text-xs sm:text-sm font-bold text-highlighted truncate">
            {{ t('mode.developer') }}
          </span>
          <span
            v-if="mode === 'developer'"
            class="inline-flex h-2 w-2 shrink-0 rounded-full bg-primary"
          />
        </div>
        <p class="hidden sm:block text-[11px] font-mono text-muted truncate">
          {{ t('mode.developer_sub') }}
        </p>
      </div>
      <UIcon
        name="i-lucide-code-2"
        :class="['hidden sm:block w-4 h-4 shrink-0 transition-colors', mode === 'developer' ? 'text-primary' : 'text-muted group-hover:text-highlighted']"
      />
    </button>
  </div>
</template>
