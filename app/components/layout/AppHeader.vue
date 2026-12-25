<script setup lang="ts">
import ColorSelector from './ColorSelector.vue'
import ThemeSelector from './ThemeSelector.vue'
import LanguageSelector from './LanguageSelector.vue'

const { t } = useI18n()
const localePath = useLocalePath()
const isMobileMenuOpen = ref(false)

const navLinks = computed(() => [
  { label: t('nav.about'), to: localePath({ path: '/', hash: '#about' }) },
  { label: t('nav.experience'), to: localePath({ path: '/', hash: '#experience' }) },
  { label: t('nav.projects'), to: localePath('/projects') },
  { label: t('nav.skills'), to: localePath({ path: '/', hash: '#skills' }) },
  { label: t('nav.certifications'), to: localePath({ path: '/', hash: '#certifications' }) },
  { label: t('nav.articles'), to: localePath({ path: '/', hash: '#articles' }) },
  { label: t('nav.contact'), to: localePath({ path: '/', hash: '#contact' }) }
])

function closeMobileMenu() {
  isMobileMenuOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-50 w-full border-b border-default bg-default/85 backdrop-blur-md transition-colors duration-200">
    <UContainer class="flex h-16 items-center justify-between">
      <!-- Logo & Personal Brand -->
      <NuxtLink :to="localePath('/')" class="group flex items-center gap-2.5 focus:outline-none">
        <div class="relative flex h-9 w-9 items-center justify-center rounded-lg border border-default bg-muted font-bold text-sm tracking-wider transition-colors group-hover:border-primary">
          <span class="text-highlighted">JAO</span>
          <span class="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-default" />
        </div>
        <div class="flex flex-col">
          <span class="text-sm font-semibold tracking-tight text-highlighted group-hover:text-primary transition-colors">
            Jugurtha AIT OUFELLA
          </span>
          <span class="text-[11px] font-mono text-muted hidden sm:inline-block">
            {{ t('hero.role_badge') }}
          </span>
        </div>
      </NuxtLink>

      <!-- Desktop Navigation Menu -->
      <nav class="hidden lg:flex items-center gap-1">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="px-3 py-1.5 text-xs font-medium text-muted hover:text-highlighted rounded-md hover:bg-muted/80 transition-colors"
          active-class="text-primary font-semibold"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <!-- Utility Controls & Actions -->
      <div class="flex items-center gap-1 sm:gap-2">
        <LanguageSelector />
        <ColorSelector />
        <ThemeSelector />

        <div class="h-4 w-px bg-default mx-1 hidden sm:block" />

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

        <!-- Mobile Menu Toggle Button -->
        <UButton
          color="neutral"
          variant="ghost"
          size="sm"
          icon="i-lucide-menu"
          class="lg:hidden cursor-pointer ml-1"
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
        <div class="p-6 flex flex-col h-full justify-between">
          <div class="space-y-6">
            <div class="flex items-center justify-between pb-4 border-b border-default">
              <NuxtLink :to="localePath('/')" class="flex items-center gap-2" @click="closeMobileMenu">
                <div class="flex h-8 w-8 items-center justify-center rounded-lg border border-default bg-muted font-bold text-xs">
                  <span>JAO</span>
                </div>
                <span class="font-semibold text-sm">Jugurtha AIT OUFELLA</span>
              </NuxtLink>
            </div>

            <!-- Mobile Nav Links -->
            <nav class="flex flex-col space-y-1">
              <NuxtLink
                v-for="link in navLinks"
                :key="link.to"
                :to="link.to"
                class="px-3 py-2 text-sm font-medium text-muted hover:text-highlighted hover:bg-muted rounded-md transition-colors"
                @click="closeMobileMenu"
              >
                {{ link.label }}
              </NuxtLink>
            </nav>
          </div>

          <!-- Bottom Socials & Quick Info in Drawer -->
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
              Lille, France · MYSTIOS
            </p>
          </div>
        </div>
      </template>
    </USlideover>
  </header>
</template>
