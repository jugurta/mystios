<script setup lang="ts">
import { clientReferencesData } from '~/data/company'

const { t } = useI18n()
</script>

<template>
  <section class="py-12 border-b border-default bg-muted/20">
    <UContainer>
      <div class="mb-8">
        <p class="text-xs font-mono font-bold uppercase tracking-wider text-primary">
          {{ t('company.clients.eyebrow') }}
        </p>
        <p class="text-xs sm:text-sm text-muted mt-1">
          {{ t('company.clients.subtitle') }}
        </p>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div
          v-for="client in clientReferencesData"
          :key="client.id"
          class="bento-card p-3.5 flex flex-col items-center justify-center text-center gap-2 bg-default/80"
        >
          <div class="h-10 w-10 rounded-lg bg-white p-1.5 border border-default/60 flex items-center justify-center shadow-2xs">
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
            <p class="text-[10px] font-mono text-muted leading-tight mt-0.5">
              {{ t(client.sectorKey) }}
            </p>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>
