<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'

const props = defineProps<{
  mode: 'company' | 'developer'
}>()

const { t } = useI18n()
const localePath = useLocalePath()
const { profile, certifications } = usePortfolio()
const { setMode } = useSiteMode()

const isEmailCopied = ref(false)

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    isEmailCopied.value = true
    setTimeout(() => {
      isEmailCopied.value = false
    }, 2500)
  } catch {
    // ignore clipboard failures
  }
}

interface HubCard {
  id: string
  icon: string
  title: string
  desc: string
  to: string
  badge?: string
  switchMode?: 'company' | 'developer'
}

const cards = computed<HubCard[]>(() => {
  if (props.mode === 'company') {
    return [
      {
        id: 'services',
        icon: 'i-lucide-sparkles',
        title: t('pages.hub.card_services_title'),
        desc: t('pages.hub.card_services_desc'),
        to: localePath('/services'),
        badge: '6'
      },
      {
        id: 'skills',
        icon: 'i-lucide-award',
        title: t('pages.hub.card_skills_title'),
        desc: t('pages.hub.card_skills_desc'),
        to: localePath('/skills'),
        badge: `${certifications.length}`
      },
      {
        id: 'architecture',
        icon: 'i-lucide-layers',
        title: t('pages.hub.card_architecture_title'),
        desc: t('pages.hub.card_architecture_desc'),
        to: localePath('/architecture')
      },
      {
        id: 'founder',
        icon: 'i-lucide-code-2',
        title: t('pages.hub.card_founder_title'),
        desc: t('pages.hub.card_founder_desc'),
        to: localePath('/developer'),
        switchMode: 'developer'
      }
    ]
  }

  return [
    {
      id: 'experience',
      icon: 'i-lucide-briefcase',
      title: t('pages.hub.card_experience_title'),
      desc: t('pages.hub.card_experience_desc'),
      to: localePath('/experience'),
      badge: `${profile.yearsOfExperience}+`
    },
    {
      id: 'skills',
      icon: 'i-lucide-award',
      title: t('pages.hub.card_skills_title'),
      desc: t('pages.hub.card_skills_desc'),
      to: localePath('/skills'),
      badge: `${certifications.length}`
    },
    {
      id: 'articles',
      icon: 'i-lucide-book-open',
      title: t('pages.hub.card_articles_title'),
      desc: t('pages.hub.card_articles_desc'),
      to: localePath('/blog')
    },
    {
      id: 'services',
      icon: 'i-lucide-building-2',
      title: t('pages.hub.card_services_title'),
      desc: t('pages.hub.card_services_desc'),
      to: localePath('/services'),
      switchMode: 'company'
    }
  ]
})

const interactiveLinks = computed(() => [
  { id: 'architecture', label: t('nav.architecture'), icon: 'i-lucide-layers', to: localePath('/architecture') },
  { id: 'cv', label: t('nav.cv'), icon: 'i-lucide-file-text', to: localePath('/cv') },
  { id: 'ai', label: t('nav.ai_mode'), icon: 'i-lucide-sparkles', to: localePath('/ai') },
  { id: 'game', label: t('nav.game_experience'), icon: 'i-lucide-gamepad-2', to: localePath('/game') }
])

function onCardClick(card: HubCard) {
  if (card.switchMode) {
    setMode(card.switchMode)
  }
}
</script>

<template>
  <section id="explore" class="section-auto py-12 sm:py-20 bg-muted/15 scroll-mt-16">
    <UContainer class="space-y-8 sm:space-y-10">
      <SectionHeading
        :badge="t('pages.hub.badge')"
        :title="mode === 'company' ? t('pages.hub.company_title') : t('pages.hub.dev_title')"
        :subtitle="mode === 'company' ? t('pages.hub.company_subtitle') : t('pages.hub.dev_subtitle')"
        class="mb-0!"
      />

      <!-- 2x2 Mobile / 4-col Desktop Page Directory -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        <NuxtLink
          v-for="card in cards"
          :key="card.id"
          :to="card.to"
          class="bento-card group flex flex-col justify-between p-4 sm:p-5 bg-default/85"
          @click="onCardClick(card)"
        >
          <div class="space-y-2.5 sm:space-y-3">
            <div class="flex items-center justify-between gap-2">
              <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <UIcon :name="card.icon" class="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <UBadge
                v-if="card.badge"
                color="primary"
                variant="subtle"
                size="xs"
                class="font-mono text-[10px]"
              >
                {{ card.badge }}
              </UBadge>
            </div>

            <h3 class="text-sm sm:text-base font-bold text-highlighted group-hover:text-primary transition-colors leading-snug">
              {{ card.title }}
            </h3>

            <p class="text-[11px] sm:text-xs text-muted leading-relaxed line-clamp-3">
              {{ card.desc }}
            </p>
          </div>

          <div class="mt-3 sm:mt-4 pt-2.5 border-t border-default/60 flex items-center justify-between text-[11px] font-mono font-semibold text-primary">
            <span>{{ t('pages.hub.open_page') }}</span>
            <UIcon name="i-lucide-arrow-right" class="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </NuxtLink>
      </div>

      <!-- Compact Interactive Tools Strip (Developer Mode) -->
      <div
        v-if="mode === 'developer'"
        class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-default bg-default/80 p-4"
      >
        <span class="text-xs font-mono font-semibold uppercase tracking-wider text-muted">
          {{ t('pages.hub.interactive_label') }}
        </span>
        <div class="flex items-center gap-2 overflow-x-auto no-scrollbar sm:flex-wrap">
          <UButton
            v-for="item in interactiveLinks"
            :key="item.id"
            color="neutral"
            variant="outline"
            size="xs"
            :icon="item.icon"
            :to="item.to"
            class="shrink-0 rounded-full font-mono"
          >
            {{ item.label }}
          </UButton>
        </div>
      </div>

      <!-- Compact Contact CTA Banner -->
      <div class="project-pane p-5 sm:p-8 relative overflow-hidden">
        <div class="bg-dot-grid absolute inset-0 opacity-25 text-muted pointer-events-none" />
        <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div class="space-y-1.5 max-w-2xl">
            <p class="text-xs font-mono font-semibold uppercase tracking-wider text-primary">
              {{ t('contact.response_time') }}
            </p>
            <h3 class="text-lg sm:text-2xl font-bold tracking-tight text-highlighted">
              {{ mode === 'company' ? t('pages.cta.company_title') : t('pages.cta.dev_title') }}
            </h3>
            <p class="text-xs sm:text-sm text-muted leading-relaxed">
              {{ mode === 'company' ? t('pages.cta.company_desc') : t('pages.cta.dev_desc') }}
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2.5 shrink-0">
            <UButton
              color="primary"
              variant="solid"
              size="lg"
              icon="i-lucide-mail"
              trailing-icon="i-lucide-arrow-right"
              :to="localePath(mode === 'company' ? '/contact' : { path: '/contact', query: { mode: 'developer' } })"
              class="rounded-full shadow-sm shadow-primary/25"
            >
              {{ mode === 'company' ? t('pages.cta.company_btn') : t('pages.cta.dev_btn') }}
            </UButton>

            <UButton
              color="neutral"
              variant="outline"
              size="md"
              :icon="isEmailCopied ? 'i-lucide-check' : 'i-lucide-copy'"
              class="project-pane-btn ring-0 cursor-pointer font-mono text-xs"
              @click="copyEmail"
            >
              {{ isEmailCopied ? t('contact.copied') : profile.email }}
            </UButton>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>
