<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import ServiceVisual from '~/components/home/services/ServiceVisual.vue'

const { t } = useI18n()
const localePath = useLocalePath()

const services = computed<Array<{ id: 'web' | 'android' | 'domotics'; title: string; desc: string; tags: string[] }>>(() => [
  {
    id: 'web',
    title: t('services.web.title'),
    desc: t('services.web.desc'),
    tags: [t('services.web.tag1'), t('services.web.tag2'), t('services.web.tag3')]
  },
  {
    id: 'android',
    title: t('services.android.title'),
    desc: t('services.android.desc'),
    tags: [t('services.android.tag1'), t('services.android.tag2'), t('services.android.tag3')]
  },
  {
    id: 'domotics',
    title: t('services.domotics.title'),
    desc: t('services.domotics.desc'),
    tags: [t('services.domotics.tag1'), t('services.domotics.tag2'), t('services.domotics.tag3')]
  }
])
</script>

<template>
  <section id="services" class="py-20 border-b border-default bg-default scroll-mt-16">
    <UContainer>
      <SectionHeading
        :badge="t('services.badge')"
        :title="t('services.title')"
        :subtitle="t('services.subtitle')"
        class="mb-10"
      />

      <ul class="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        <li
          v-for="service in services"
          :key="service.id"
          class="flex"
        >
          <article class="project-pane group flex h-full w-full flex-col p-2.5">
            <ServiceVisual
              :service-id="service.id"
              :title="service.title"
            />

            <div class="flex flex-1 flex-col p-4 sm:p-5">
              <h3 class="text-lg sm:text-xl font-bold tracking-tight text-highlighted group-hover:text-primary transition-colors">
                {{ service.title }}
              </h3>

              <p class="mt-2.5 text-sm text-muted leading-relaxed">
                {{ service.desc }}
              </p>

              <div class="mt-auto pt-5 flex flex-wrap gap-1.5">
                <UBadge
                  v-for="tag in service.tags"
                  :key="tag"
                  color="neutral"
                  variant="subtle"
                  size="sm"
                  class="font-mono text-[10px]"
                >
                  {{ tag }}
                </UBadge>
              </div>
            </div>
          </article>
        </li>
      </ul>

      <div class="mt-8">
        <UButton
          color="primary"
          variant="solid"
          size="md"
          trailing-icon="i-lucide-arrow-right"
          :to="localePath({ path: '/', hash: '#contact' })"
          class="rounded-full"
        >
          {{ t('services.cta') }}
        </UButton>
      </div>
    </UContainer>
  </section>
</template>
