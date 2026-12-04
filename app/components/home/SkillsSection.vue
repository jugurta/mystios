<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'

const { t } = useI18n()
const { skillGroups } = usePortfolio()
</script>

<template>
  <section id="skills" class="py-20 border-b border-default bg-muted/20 scroll-mt-16">
    <UContainer>
      <SectionHeading
        :badge="t('skills.badge')"
        :title="t('skills.title')"
        :subtitle="t('skills.subtitle')"
      />

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="group in skillGroups"
          :key="group.id"
          class="rounded-2xl border border-default bg-default p-6 space-y-4 shadow-xs hover:border-primary/50 transition-colors"
        >
          <div class="flex items-center gap-2.5 pb-2 border-b border-default">
            <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <UIcon :name="group.icon" class="w-4 h-4" />
            </div>
            <h3 class="font-bold text-sm text-highlighted">
              {{ t(group.titleKey) }}
            </h3>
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
