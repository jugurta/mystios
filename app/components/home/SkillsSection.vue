<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import SectionContainer from '~/components/common/SectionContainer.vue'

defineProps<{
  embedded?: boolean
}>()

const { t } = useI18n()
const localePath = useLocalePath()
const { skillGroups } = usePortfolio()

const activeGroupId = ref<string>('all')

const filteredGroups = computed(() => {
  if (activeGroupId.value === 'all') return skillGroups
  return skillGroups.filter(g => g.id === activeGroupId.value)
})
</script>

<template>
  <section
    id="skills"
    :class="embedded ? 'scroll-mt-20' : 'py-14 sm:py-20 border-b border-default bg-muted/20 scroll-mt-16'"
  >
    <SectionContainer :embedded="embedded">
      <SectionHeading
        v-if="!embedded"
        :badge="t('skills.badge')"
        :title="t('skills.title')"
        :subtitle="t('skills.subtitle')"
      />

      <!-- Interactive Category Filter Pills -->
      <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap mb-6 sm:mb-8">
        <button
          type="button"
          :class="[
            'shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 border cursor-pointer',
            activeGroupId === 'all'
              ? 'bg-primary text-inverted border-primary shadow-sm shadow-primary/25'
              : 'bg-default/80 text-muted border-default hover:text-highlighted hover:border-primary/40'
          ]"
          @click="activeGroupId = 'all'"
        >
          <span>{{ t('skills.filter_all') }}</span>
          <span class="text-[10px] font-mono opacity-80">{{ skillGroups.length }}</span>
        </button>

        <button
          v-for="group in skillGroups"
          :key="group.id"
          type="button"
          :class="[
            'shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 border cursor-pointer',
            activeGroupId === group.id
              ? 'bg-primary text-inverted border-primary shadow-sm shadow-primary/25'
              : 'bg-default/80 text-muted border-default hover:text-highlighted hover:border-primary/40'
          ]"
          @click="activeGroupId = group.id"
        >
          <UIcon :name="group.icon" class="w-3.5 h-3.5" />
          <span>{{ t(group.titleKey) }}</span>
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <div
          v-for="group in filteredGroups"
          :key="group.id"
          class="bento-card p-4 sm:p-6 space-y-3 sm:space-y-4 shadow-xs"
        >
          <div class="flex items-center justify-between gap-2 pb-3 border-b border-default">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <UIcon :name="group.icon" class="w-4 h-4" />
              </div>
              <h3 class="font-bold text-sm text-highlighted truncate">
                {{ t(group.titleKey) }}
              </h3>
            </div>
            <UBadge color="neutral" variant="subtle" size="xs" class="font-mono shrink-0">
              {{ group.skills.length }}
            </UBadge>
          </div>

          <div class="flex flex-wrap gap-1.5">
            <UBadge
              v-for="skill in group.skills"
              :key="skill.name"
              :color="skill.featured ? 'primary' : 'neutral'"
              :variant="skill.featured ? 'solid' : 'subtle'"
              size="md"
              class="font-mono text-xs"
            >
              {{ skill.name }}
            </UBadge>
          </div>
        </div>
      </div>

      <!-- Architecture Blueprint Explorer CTA -->
      <div class="mt-8 sm:mt-10 rounded-2xl border border-primary/25 bg-primary/5 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5">
        <div class="space-y-1.5 max-w-xl">
          <div class="flex items-center gap-2 text-primary">
            <UIcon name="i-lucide-layers" class="w-4 h-4" />
            <span class="text-xs font-mono font-bold uppercase tracking-wider">{{ t('arch.badge') }}</span>
          </div>
          <h3 class="text-base sm:text-lg font-bold text-highlighted">
            {{ t('arch.cta_title') }}
          </h3>
          <p class="text-xs sm:text-sm text-muted">
            {{ t('arch.cta_desc') }}
          </p>
        </div>

        <UButton
          color="primary"
          variant="solid"
          size="md"
          icon="i-lucide-arrow-right"
          trailing
          :to="localePath('/architecture')"
          class="shrink-0"
        >
          {{ t('arch.cta_button') }}
        </UButton>
      </div>
    </SectionContainer>
  </section>
</template>
