<script setup lang="ts">
import { clientReferencesData } from '~/data/company'

const { t } = useI18n()
</script>

<template>
  <section class="section-auto py-8 sm:py-12 border-b border-default bg-muted/20">
    <UContainer>
      <div class="mb-5 sm:mb-8">
        <p class="text-xs font-mono font-bold uppercase tracking-wider text-primary">
          {{ t('company.clients.eyebrow') }}
        </p>
        <p class="text-xs sm:text-sm text-muted mt-1">
          {{ t('company.clients.subtitle') }}
        </p>
      </div>

      <div class="flex gap-2.5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1 sm:grid sm:grid-cols-3 lg:grid-cols-6 sm:gap-3 sm:overflow-visible sm:pb-0">
        <div
          v-for="client in clientReferencesData"
          :key="client.id"
          class="bento-card w-36 shrink-0 snap-start sm:w-auto p-3 sm:p-3.5 flex flex-col items-center justify-center text-center gap-2 bg-default/80"
        >
          <div class="h-9 w-9 sm:h-10 sm:w-10 rounded-lg bg-white p-1.5 border border-default/60 flex items-center justify-center shadow-2xs">
            <img
              :src="client.logo"
              :alt="client.name"
              width="32"
              height="32"
              class="max-h-full max-w-full object-contain"
              loading="lazy"
              decoding="async"
            >
          </div>
          <div>
            <p class="text-xs font-bold text-highlighted">
              {{ client.name }}
            </p>
            <p class="text-[10px] font-mono text-muted leading-tight mt-0.5 line-clamp-1 sm:line-clamp-none">
              {{ t(client.sectorKey) }}
            </p>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>
