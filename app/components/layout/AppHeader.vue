<script setup lang="ts">
import BrandMark from '~/components/common/BrandMark.vue'
import PreferencesMenu from './PreferencesMenu.vue'
import type { SiteMode } from '~/composables/useSiteMode'

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const router = useRouter()
const { isAsleep, wakeUp } = useFloatingAssistant()
const { user } = useAuth()
const { mode, isCompany, setMode } = useSiteMode()
const isCommandOpen = useState<boolean>('command-palette-open', () => false)
const isMobileMenuOpen = ref(false)

const scrollProgress = ref(0)
const activeSection = ref<string>('')
let observer: IntersectionObserver | null = null

const SECTION_IDS = ['about', 'services', 'process', 'experience', 'projects', 'skills', 'certifications', 'articles', 'founder', 'contact']

function switchSide(next: SiteMode) {
  setMode(next)
  const homePath = localePath('/')
  if (next === 'company') {
    if (route.path === homePath) {
      const query = { ...route.query }
      delete query.mode
      router.replace({ query })
    } else if (!route.path.endsWith('/company') && !route.path.endsWith('/services')) {
      router.push(homePath)
    }
  } else {
    if (route.path === homePath) {
      router.replace({ query: { ...route.query, mode: 'developer' } })
    } else if (route.path.endsWith('/company') || route.path.endsWith('/services')) {
      router.push(localePath({ path: '/', query: { mode: 'developer' } }))
    }
  }
}

const navLinks = computed(() => [
  { id: 'company', label: t('nav.company'), to: localePath('/'), isGame: false, isAi: false },
  { id: 'services', label: t('nav.services'), to: localePath('/services'), isGame: false, isAi: false },
  { id: 'about', label: t('nav.about'), to: localePath({ path: '/developer', hash: '#about' }), isGame: false, isAi: false },
  { id: 'experience', label: t('nav.experience'), to: localePath({ path: '/developer', hash: '#experience' }), isGame: false, isAi: false },
  { id: 'projects', label: t('nav.projects'), to: localePath('/projects'), isGame: false, isAi: false },
  { id: 'architecture', label: t('nav.architecture'), to: localePath('/architecture'), isGame: false, isAi: false },
  { id: 'skills', label: t('nav.skills'), to: localePath({ path: '/developer', hash: '#skills' }), isGame: false, isAi: false },
  { id: 'certifications', label: t('nav.certifications'), to: localePath({ path: '/developer', hash: '#certifications' }), isGame: false, isAi: false },
  { id: 'articles', label: t('nav.articles'), to: localePath({ path: '/developer', hash: '#articles' }), isGame: false, isAi: false },
  { id: 'ai', label: t('nav.ai_mode'), to: localePath('/ai'), isGame: false, isAi: true },
  { id: 'agent', label: t('footer.agent_mode'), to: localePath('/agent'), isGame: false, isAi: false },
  { id: 'game', label: t('nav.game_experience'), to: localePath('/game'), isGame: true, isAi: false },
  { id: 'contact', label: t('nav.contact'), to: localePath({ path: isCompany.value ? '/' : '/developer', hash: '#contact' }), isGame: false, isAi: false }
])

const PROFILE_SECTION_IDS = ['about', 'experience', 'skills', 'certifications']

const isProfileActive = computed(() => PROFILE_SECTION_IDS.includes(activeSection.value))
const isInteractiveActive = computed(() =>
  route.path.endsWith('/ai') || route.path.endsWith('/game') || route.path.endsWith('/architecture')
)

const profileMenuItems = computed(() => [
  [
    { id: 'about', label: t('nav.about'), icon: 'i-lucide-user', to: localePath({ path: '/developer', hash: '#about' }) },
    { id: 'experience', label: t('nav.experience'), icon: 'i-lucide-briefcase', to: localePath({ path: '/developer', hash: '#experience' }) },
    { id: 'skills', label: t('nav.skills'), icon: 'i-lucide-code-2', to: localePath({ path: '/developer', hash: '#skills' }) },
    { id: 'certifications', label: t('nav.certifications'), icon: 'i-lucide-award', to: localePath({ path: '/developer', hash: '#certifications' }) }
  ]
])

const interactiveMenuItems = computed(() => [
  [
    { id: 'ai', label: t('nav.ai_mode'), icon: 'i-lucide-sparkles', to: localePath('/ai') },
    { id: 'architecture', label: t('nav.architecture'), icon: 'i-lucide-layers', to: localePath('/architecture') },
    { id: 'agent', label: t('footer.agent_mode'), icon: 'i-lucide-bot', to: localePath('/agent') },
    { id: 'game', label: t('nav.game_experience'), icon: 'i-lucide-gamepad-2', to: localePath('/game') }
  ]
])

const developerDesktopLinks = computed(() => [
  { id: 'services', label: t('nav.services'), to: localePath('/services'), isGame: false, isAi: false },
  { id: 'projects', label: t('nav.projects'), to: localePath('/projects'), isGame: false, isAi: false },
  { id: 'articles', label: t('nav.articles'), to: localePath({ path: '/developer', hash: '#articles' }), isGame: false, isAi: false },
  { id: 'contact', label: t('nav.contact'), to: localePath({ path: '/developer', hash: '#contact' }), isGame: false, isAi: false }
])

const companyDesktopLinks = computed(() => [
  { id: 'services', label: t('nav.services'), to: localePath('/services'), isGame: false, isAi: false },
  { id: 'process', label: t('nav.process'), to: localePath({ path: '/', hash: '#process' }), isGame: false, isAi: false },
  { id: 'projects', label: t('nav.projects'), to: localePath('/projects'), isGame: false, isAi: false },
  { id: 'architecture', label: t('nav.architecture'), to: localePath('/architecture'), isGame: false, isAi: false },
  { id: 'founder', label: t('nav.founder'), to: localePath({ path: '/', hash: '#founder' }), isGame: false, isAi: false },
  { id: 'contact', label: t('nav.contact'), to: localePath({ path: '/', hash: '#contact' }), isGame: false, isAi: false }
])

function isLinkActive(link: { id: string; isGame: boolean; isAi: boolean }) {
  if (link.isAi) return route.path.endsWith('/ai')
  if (link.isGame) return route.path.endsWith('/game')
  if (link.id === 'agent') return route.path.endsWith('/agent')
  if (link.id === 'services' && route.path.endsWith('/services')) return true
  if (link.id === 'company' && route.path.endsWith('/company')) return true
  if (link.id === 'architecture' && route.path.endsWith('/architecture')) return true
  if (link.id === 'projects' && route.path.endsWith('/projects')) return true
  return activeSection.value === link.id
}

let scrollRaf: number | null = null

function updateScrollProgress() {
  if (scrollRaf !== null) return
  scrollRaf = requestAnimationFrame(() => {
    scrollRaf = null
    const scrollTop = window.scrollY
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    scrollProgress.value = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0
  })
}

function setupScrollSpy() {
  observer?.disconnect()
  if (typeof IntersectionObserver === 'undefined') return

  const visible = new Map<string, number>()
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          visible.set(entry.target.id, entry.intersectionRatio)
        } else {
          visible.delete(entry.target.id)
        }
      }
      let bestId = ''
      let bestRatio = 0
      for (const [id, ratio] of visible.entries()) {
        if (ratio > bestRatio) {
          bestRatio = ratio
          bestId = id
        }
      }
      if (bestId) activeSection.value = bestId
    },
    {
      rootMargin: '-20% 0px -55% 0px',
      threshold: [0.1, 0.25, 0.5]
    }
  )

  for (const id of SECTION_IDS) {
    const el = document.getElementById(id)
    if (el) observer.observe(el)
  }
}

watch(() => [route.fullPath, mode.value], () => {
  nextTick(() => {
    activeSection.value = ''
    setupScrollSpy()
    updateScrollProgress()
  })
})

onMounted(() => {
  updateScrollProgress()
  setupScrollSpy()
  window.addEventListener('scroll', updateScrollProgress, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateScrollProgress)
  if (scrollRaf !== null) cancelAnimationFrame(scrollRaf)
  observer?.disconnect()
})

function closeMobileMenu() {
  isMobileMenuOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-50 w-full border-b border-default/80 bg-default/75 backdrop-blur-xl transition-colors duration-200 print:hidden">
    <!-- Reading progress bar -->
    <div
      class="pointer-events-none absolute top-0 left-0 h-[2px] bg-gradient-to-r from-primary via-primary/80 to-primary/50 transition-[width] duration-150"
      :style="{ width: `${scrollProgress}%` }"
    />

    <UContainer class="flex h-16 items-center justify-between gap-2">
      <!-- Adaptive Brand + Side-by-Side Mode Switcher -->
      <div class="flex items-center gap-2.5 sm:gap-3 shrink-0 min-w-0">
        <NuxtLink
          :to="localePath(isCompany ? '/' : { path: '/', query: { mode: 'developer' } })"
          class="group flex items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 shrink-0"
        >
          <BrandMark v-if="isCompany" />
          <div
            v-else
            class="relative flex h-9 w-9 items-center justify-center rounded-xl border border-default bg-muted/80 transition-all duration-200 group-hover:border-primary group-hover:shadow-sm group-hover:shadow-primary/20"
          >
            <img
              src="/images/avatar.webp"
              alt="Jugurtha AIT OUFELLA"
              width="36"
              height="36"
              class="h-full w-full rounded-xl object-cover"
            >
            <span class="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-default" />
          </div>

          <div class="flex flex-col">
            <div class="flex items-center gap-1.5">
              <span class="text-sm font-semibold tracking-tight text-highlighted group-hover:text-primary transition-colors">
                {{ isCompany ? 'MYSTIOS' : 'Jugurtha AIT OUFELLA' }}
              </span>
              <span
                v-if="isCompany"
                class="hidden xl:inline-block rounded-md border border-primary/25 bg-primary/10 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-primary"
              >
                STUDIO
              </span>
            </div>
            <span class="text-[11px] font-mono text-muted hidden xl:inline-block">
              {{ isCompany ? t('company.tagline_short') : t('hero.role_badge') }}
            </span>
          </div>
        </NuxtLink>

        <!-- Segmented Side-by-Side Toggle: MYSTIOS (Left/First) | Developer (Right) -->
        <div
          role="group"
          :aria-label="t('mode.switch_aria')"
          class="hidden sm:inline-flex items-center rounded-full border border-default bg-muted/50 p-0.5 text-[11px] font-semibold"
        >
          <button
            type="button"
            data-testid="header-mode-company"
            :aria-pressed="isCompany"
            class="inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-all duration-150 cursor-pointer"
            :class="isCompany
              ? 'bg-primary text-white shadow-xs'
              : 'text-muted hover:text-highlighted'"
            @click="switchSide('company')"
          >
            <UIcon name="i-lucide-building-2" class="w-3 h-3" />
            <span>{{ t('mode.company') }}</span>
          </button>
          <button
            type="button"
            data-testid="header-mode-developer"
            :aria-pressed="!isCompany"
            class="inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-all duration-150 cursor-pointer"
            :class="!isCompany
              ? 'bg-primary text-white shadow-xs'
              : 'text-muted hover:text-highlighted'"
            @click="switchSide('developer')"
          >
            <UIcon name="i-lucide-code-2" class="w-3 h-3" />
            <span>{{ t('mode.developer') }}</span>
          </button>
        </div>
      </div>

      <!-- Desktop Navigation Menu (Adaptive per Side) -->
      <nav :aria-label="t('nav.navigation')" class="hidden lg:flex items-center gap-1">
        <template v-if="!isCompany">
          <UDropdownMenu :items="profileMenuItems">
            <button
              type="button"
              :class="[
                'inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                isProfileActive
                  ? 'bg-primary/10 text-primary font-semibold'
                  : 'text-muted hover:text-highlighted hover:bg-muted/70'
              ]"
            >
              <span>{{ t('nav.profile') }}</span>
              <UIcon name="i-lucide-chevron-down" class="w-3.5 h-3.5 opacity-70" />
            </button>
          </UDropdownMenu>

          <NuxtLink
            v-for="link in developerDesktopLinks"
            :key="link.to"
            :to="link.to"
            :aria-current="isLinkActive(link) ? 'page' : undefined"
            :class="[
              'px-2.5 py-1.5 text-xs font-medium rounded-lg transition-all duration-200',
              isLinkActive(link)
                ? 'bg-primary/10 text-primary font-semibold'
                : 'text-muted hover:text-highlighted hover:bg-muted/70'
            ]"
          >
            {{ link.label }}
          </NuxtLink>

          <UDropdownMenu :items="interactiveMenuItems">
            <button
              type="button"
              :class="[
                'ml-1 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 border cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                isInteractiveActive
                  ? 'bg-primary text-white border-primary shadow-sm shadow-primary/30'
                  : 'bg-primary/10 text-primary border-primary/25 hover:bg-primary/20 hover:border-primary/50'
              ]"
            >
              <UIcon name="i-lucide-sparkles" class="w-3.5 h-3.5" />
              <span>{{ t('nav.interactive') }}</span>
              <UIcon name="i-lucide-chevron-down" class="w-3 h-3 opacity-80" />
            </button>
          </UDropdownMenu>
        </template>

        <template v-else>
          <NuxtLink
            v-for="link in companyDesktopLinks"
            :key="link.id"
            :to="link.to"
            :aria-current="isLinkActive(link) ? 'page' : undefined"
            :class="[
              'px-2.5 py-1.5 text-xs font-medium rounded-lg transition-all duration-200',
              isLinkActive(link)
                ? 'bg-primary/10 text-primary font-semibold'
                : 'text-muted hover:text-highlighted hover:bg-muted/70'
            ]"
          >
            {{ link.label }}
          </NuxtLink>
        </template>
      </nav>

      <!-- Utility Controls & Actions -->
      <div class="flex items-center gap-1 sm:gap-1.5 shrink-0">
        <NuxtLink
          :to="localePath('/agent')"
          :class="[
            'hidden xl:inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-mono font-medium transition-colors',
            route.path.endsWith('/agent')
              ? 'border-primary bg-primary/15 text-primary'
              : 'border-default bg-muted/40 text-muted hover:border-primary/40 hover:text-highlighted'
          ]"
        >
          <UIcon name="i-lucide-bot" class="w-3.5 h-3.5 shrink-0" />
          <span>{{ t('footer.agent_mode') }}</span>
        </NuxtLink>

        <ClientOnly>
          <NuxtLink
            v-if="user?.email"
            :to="localePath('/admin')"
            class="hidden md:inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[11px] font-mono font-medium text-primary hover:bg-primary/20 transition-colors max-w-[160px]"
            :title="user.email"
          >
            <UIcon name="i-lucide-mail" class="w-3 h-3 shrink-0" />
            <span class="truncate">{{ user.email }}</span>
          </NuxtLink>
        </ClientOnly>

        <Transition name="nap">
          <button
            v-if="isAsleep"
            type="button"
            class="nap-btn"
            :title="t('ai.floating.wake_up')"
            :aria-label="t('ai.floating.wake_up')"
            @click="wakeUp"
          >
            <img
              src="/images/avatar.webp"
              alt="AI Assistant sleeping"
              width="28"
              height="28"
              class="w-7 h-7 rounded-lg object-contain border border-default bg-muted/60 p-0.5"
            >
            <i aria-hidden="true">Z</i>
            <i aria-hidden="true">z</i>
          </button>
        </Transition>

        <UButton
          color="neutral"
          variant="outline"
          size="xs"
          icon="i-lucide-search"
          class="cursor-pointer gap-1.5"
          @click="isCommandOpen = true"
        >
          <span class="sr-only">{{ t('nav.search') }} </span>
          <kbd class="hidden sm:inline-flex items-center font-mono text-[10px] text-muted">
            Ctrl K
          </kbd>
        </UButton>

        <PreferencesMenu />

        <UButton
          color="neutral"
          variant="ghost"
          size="sm"
          icon="i-simple-icons-github"
          to="https://github.com/jugurta"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub Profile"
          class="cursor-pointer hidden sm:inline-flex"
        />

        <UButton
          color="neutral"
          variant="ghost"
          size="sm"
          icon="i-lucide-menu"
          class="lg:hidden cursor-pointer ml-0.5"
          aria-label="Open mobile menu"
          @click="isMobileMenuOpen = true"
        />
      </div>
    </UContainer>

    <!-- Mobile Navigation Drawer -->
    <USlideover
      v-model:open="isMobileMenuOpen"
      :title="t('nav.navigation')"
      :description="t('nav.portfolio_description')"
    >
      <template #content>
        <div class="p-6 flex flex-col h-full justify-between overflow-y-auto">
          <div class="space-y-5">
            <div class="flex items-center justify-between pb-4 border-b border-default">
              <NuxtLink :to="localePath(isCompany ? '/company' : '/')" class="flex items-center gap-2" @click="closeMobileMenu">
                <BrandMark v-if="isCompany" size="sm" />
                <div v-else class="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg border border-default bg-muted">
                  <img
                    src="/images/avatar.webp"
                    alt="Jugurtha AIT OUFELLA"
                    width="32"
                    height="32"
                    class="h-full w-full object-cover"
                  >
                </div>
                <span class="font-semibold text-sm">{{ isCompany ? 'MYSTIOS' : 'Jugurtha AIT OUFELLA' }}</span>
              </NuxtLink>
            </div>

            <!-- Mobile Mode Switcher (MYSTIOS Left | Developer Right) -->
            <div class="grid grid-cols-2 gap-1.5 rounded-xl border border-default bg-muted/40 p-1">
              <button
                type="button"
                class="inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer"
                :class="isCompany ? 'bg-primary text-white shadow-xs' : 'text-muted'"
                @click="switchSide('company'); closeMobileMenu()"
              >
                <UIcon name="i-lucide-building-2" class="w-3.5 h-3.5" />
                <span>{{ t('mode.company') }}</span>
              </button>
              <button
                type="button"
                class="inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer"
                :class="!isCompany ? 'bg-primary text-white shadow-xs' : 'text-muted'"
                @click="switchSide('developer'); closeMobileMenu()"
              >
                <UIcon name="i-lucide-code-2" class="w-3.5 h-3.5" />
                <span>{{ t('mode.developer') }}</span>
              </button>
            </div>

            <!-- Mobile Nav Links -->
            <nav :aria-label="`${t('nav.navigation')} (mobile)`" class="flex flex-col space-y-1">
              <NuxtLink
                v-for="link in navLinks"
                :key="link.to"
                :to="link.to"
                :aria-current="isLinkActive(link) ? 'page' : undefined"
                :class="[
                  'flex items-center gap-2 px-3 py-2.5 text-sm font-medium rounded-xl transition-colors',
                  link.isGame || link.isAi
                    ? 'bg-primary/10 text-primary font-semibold border border-primary/25 mt-2'
                    : isLinkActive(link)
                      ? 'bg-primary/10 text-primary font-semibold'
                      : 'text-muted hover:text-highlighted hover:bg-muted'
                ]"
                @click="closeMobileMenu"
              >
                <UIcon v-if="link.isAi" name="i-lucide-sparkles" class="w-4 h-4" />
                <UIcon v-else-if="link.isGame" name="i-lucide-gamepad-2" class="w-4 h-4" />
                <span>{{ link.label }}</span>
              </NuxtLink>
            </nav>
          </div>

          <div class="pt-6 border-t border-default space-y-4">
            <div class="flex items-center gap-3">
              <UButton
                color="neutral"
                variant="outline"
                size="sm"
                icon="i-simple-icons-github"
                to="https://github.com/jugurta"
                target="_blank"
                rel="noopener noreferrer"
                class="flex-1 justify-center"
              >
                GitHub
              </UButton>
              <UButton
                color="neutral"
                variant="outline"
                size="sm"
                icon="i-simple-icons-linkedin"
                to="https://www.linkedin.com/in/jugurtha-aitoufella/"
                target="_blank"
                rel="noopener noreferrer"
                class="flex-1 justify-center"
              >
                LinkedIn
              </UButton>
            </div>
            <p class="text-xs text-muted text-center font-mono">
              Lille & Paris, France · MYSTIOS SARL
            </p>
          </div>
        </div>
      </template>
    </USlideover>
  </header>
</template>

<style scoped>
.nap-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 0.65rem;
}

.nap-btn:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: 2px;
}

.nap-btn img {
  transition: scale 0.3s cubic-bezier(0.2, 1.7, 0.4, 1);
  display: block;
}

.nap-btn:hover img {
  scale: 1.15;
}

.nap-btn i {
  font-style: normal;
  font-weight: 700;
  font-size: 0.65rem;
  line-height: 1;
  color: var(--ui-primary);
  opacity: 0;
  position: absolute;
  top: -0.15rem;
  right: -0.15rem;
  pointer-events: none;
}

.nap-btn i + i {
  font-size: 0.5rem;
  top: -0.4rem;
  right: -0.45rem;
}

.nap-enter-from,
.nap-leave-to {
  opacity: 0;
  scale: 0.4;
}

@media (prefers-reduced-motion: no-preference) {
  .nap-enter-active {
    transition: opacity 0.25s, scale 0.4s cubic-bezier(0.2, 1.7, 0.4, 1);
  }

  .nap-leave-active {
    transition: opacity 0.2s, scale 0.2s;
  }

  .nap-btn img {
    animation: nap-breathe 3.6s ease-in-out infinite;
  }

  @keyframes nap-breathe {
    50% {
      transform: scale(1.06);
    }
  }

  .nap-btn i {
    animation: nap-zed 3.6s ease-out infinite;
  }

  .nap-btn i + i {
    animation-delay: 0.7s;
  }

  @keyframes nap-zed {
    0% {
      opacity: 0;
      translate: -4px 6px;
    }
    40% {
      opacity: 1;
    }
    90%,
    100% {
      opacity: 0;
      translate: 3px -4px;
    }
  }
}
</style>
