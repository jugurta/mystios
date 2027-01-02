<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'

const { t } = useI18n()

const steps = computed(() => [
  {
    num: t('company.process.s1_num'),
    icon: 'i-lucide-layers',
    title: t('company.process.s1_title'),
    desc: t('company.process.s1_desc')
  },
  {
    num: t('company.process.s2_num'),
    icon: 'i-lucide-sparkles',
    title: t('company.process.s2_title'),
    desc: t('company.process.s2_desc')
  },
  {
    num: t('company.process.s3_num'),
    icon: 'i-lucide-rocket',
    title: t('company.process.s3_title'),
    desc: t('company.process.s3_desc')
  },
  {
    num: t('company.process.s4_num'),
    icon: 'i-lucide-activity',
    title: t('company.process.s4_title'),
    desc: t('company.process.s4_desc')
  }
])
</script>

<template>
  <section id="process" class="py-20 border-b border-default bg-muted/15 scroll-mt-16">
    <UContainer>
      <SectionHeading
        :badge="t('company.process.badge')"
        :title="t('company.process.title')"
        :subtitle="t('company.process.subtitle')"
      />

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div
          v-for="step in steps"
          :key="step.num"
          class="bento-card p-6 flex flex-col justify-between gap-4 bg-default/80"
        >
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <UIcon :name="step.icon" class="w-5 h-5" />
              </div>
              <span class="font-mono text-xs font-bold text-primary/80 px-2.5 py-1 rounded-full border border-primary/25 bg-primary/5">
                {{ step.num }}
              </span>
            </div>

            <h3 class="text-base font-bold text-highlighted">
              {{ step.title }}
            </h3>

            <p class="text-xs sm:text-sm text-muted leading-relaxed">
              {{ step.desc }}
            </p>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>
