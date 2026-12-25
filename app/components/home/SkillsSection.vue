<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'

const { t } = useI18n()
const { skillGroups } = usePortfolio()

const activeGroupId = ref<string>('all')

const filteredGroups = computed(() => {
  if (activeGroupId.value === 'all') return skillGroups
  return skillGroups.filter(g => g.id === activeGroupId.value)
})
</script>

<template>
  <section id="skills" class="py-20 border-b border-default bg-muted/20 scroll-mt-16">
    <UContainer>
      <SectionHeading
        :badge="t('skills.badge')"
        :title="t('skills.title')"
        :subtitle="t('skills.subtitle')"
      />

      <!-- Interactive Category Filter Pills -->
      <div class="flex flex-wrap items-center gap-2 mb-8">
        <button
          type="button"
          :class="[
            'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 border cursor-pointer',
            activeGroupId === 'all'
              ? 'bg-primary text-white border-primary shadow-sm shadow-primary/25'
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
            'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 border cursor-pointer',
            activeGroupId === group.id
              ? 'bg-primary text-white border-primary shadow-sm shadow-primary/25'
              : 'bg-default/80 text-muted border-default hover:text-highlighted hover:border-primary/40'
          ]"
          @click="activeGroupId = group.id"
        >
          <UIcon :name="group.icon" class="w-3.5 h-3.5" />
          <span>{{ t(group.titleKey) }}</span>
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="group in filteredGroups"
          :key="group.id"
          class="bento-card p-6 space-y-4 shadow-xs"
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
    </UContainer>
  </section>
</template>
