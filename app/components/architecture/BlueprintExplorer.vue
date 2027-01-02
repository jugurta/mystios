<script setup lang="ts">
import { architectureBlueprintsData } from '~/data/architectureBlueprints'

const { t } = useI18n()

const activeBlueprintId = ref<string>(architectureBlueprintsData[0]!.id)
const activeBlueprint = computed(() =>
  architectureBlueprintsData.find(b => b.id === activeBlueprintId.value) ?? architectureBlueprintsData[0]!
)

const activeLayerId = ref<string>(architectureBlueprintsData[0]!.layers[0]!.id)
const activeLayer = computed(() =>
  activeBlueprint.value.layers.find(l => l.id === activeLayerId.value) ?? activeBlueprint.value.layers[0]!
)

function selectBlueprint(id: string) {
  activeBlueprintId.value = id
  const found = architectureBlueprintsData.find(b => b.id === id)
  if (found && found.layers.length > 0) {
    activeLayerId.value = found.layers[0]!.id
  }
  copied.value = false
}

function selectLayer(id: string) {
  activeLayerId.value = id
  copied.value = false
}

function isConnectedToActive(layerId: string) {
  return layerId !== activeLayer.value.id && activeLayer.value.connections.includes(layerId)
}

const connectedLayers = computed(() =>
  activeBlueprint.value.layers.filter(l => activeLayer.value.connections.includes(l.id))
)

const copied = ref(false)
async function copySnippet() {
  try {
    await navigator.clipboard.writeText(activeLayer.value.codeSnippet)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    // ignore clipboard errors in unsupported contexts
  }
}
</script>

<template>
  <div class="space-y-8">
    <!-- Blueprint Tabs -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <button
        v-for="bp in architectureBlueprintsData"
        :key="bp.id"
        type="button"
        :aria-pressed="activeBlueprint.id === bp.id"
        :class="[
          'text-left rounded-2xl border p-5 transition-all duration-200 cursor-pointer space-y-2',
          activeBlueprint.id === bp.id
            ? 'border-primary bg-primary/10 shadow-sm shadow-primary/15'
            : 'border-default bg-default/70 hover:border-primary/40 hover:bg-muted/30'
        ]"
        @click="selectBlueprint(bp.id)"
      >
        <div class="flex items-center justify-between gap-2">
          <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <UIcon :name="bp.icon" class="w-4 h-4" />
          </div>
          <UBadge
            :color="activeBlueprint.id === bp.id ? 'primary' : 'neutral'"
            variant="subtle"
            size="xs"
            class="font-mono"
          >
            {{ bp.badge }}
          </UBadge>
        </div>
        <h2 class="text-sm sm:text-base font-bold text-highlighted">
          {{ t(bp.titleKey) }}
        </h2>
        <p class="text-xs text-muted leading-relaxed">
          {{ t(bp.subtitleKey) }}
        </p>
      </button>
    </div>

    <!-- Interactive Diagram + Inspector -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <!-- Left: Vertical Layer Flow -->
      <div class="lg:col-span-5 space-y-2">
        <p class="text-xs font-mono text-muted mb-3 flex items-center gap-1.5">
          <UIcon name="i-lucide-info" class="w-3.5 h-3.5 text-primary" />
          <span>{{ t('arch.select_layer_hint') }}</span>
        </p>

        <template v-for="(layer, idx) in activeBlueprint.layers" :key="layer.id">
          <button
            type="button"
            :aria-pressed="activeLayer.id === layer.id"
            :class="[
              'w-full text-left rounded-2xl border p-4 transition-all duration-200 cursor-pointer space-y-2',
              activeLayer.id === layer.id
                ? 'border-primary bg-primary/10 shadow-md shadow-primary/10 ring-1 ring-primary/30'
                : isConnectedToActive(layer.id)
                  ? 'border-primary/40 bg-primary/5 hover:border-primary'
                  : 'border-default bg-default/75 hover:border-primary/40 hover:bg-muted/30'
            ]"
            @click="selectLayer(layer.id)"
          >
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <div
                  :class="[
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors',
                    activeLayer.id === layer.id
                      ? 'bg-primary text-inverted'
                      : 'bg-primary/10 text-primary'
                  ]"
                >
                  <UIcon :name="layer.icon" class="w-4 h-4" />
                </div>
                <div class="min-w-0">
                  <p class="text-sm font-bold text-highlighted truncate">
                    {{ t(layer.nameKey) }}
                  </p>
                  <p class="text-[11px] font-mono text-muted truncate">
                    {{ t(layer.roleKey) }}
                  </p>
                </div>
              </div>
              <UBadge
                v-if="isConnectedToActive(layer.id)"
                color="primary"
                variant="subtle"
                size="xs"
                class="font-mono shrink-0"
              >
                ↔
              </UBadge>
            </div>

            <div class="flex flex-wrap gap-1 pt-1">
              <span
                v-for="item in layer.tech.slice(0, 3)"
                :key="item"
                class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-muted/70 text-muted border border-default/60"
              >
                {{ item }}
              </span>
            </div>
          </button>

          <div
            v-if="idx < activeBlueprint.layers.length - 1"
            class="flex justify-center py-0.5"
            aria-hidden="true"
          >
            <div class="flex flex-col items-center">
              <span class="h-3 w-px bg-primary/40" />
              <span class="h-1.5 w-1.5 rounded-full bg-primary/50" />
            </div>
          </div>
        </template>
      </div>

      <!-- Right: Layer Inspector -->
      <div class="lg:col-span-7 bento-card p-6 sm:p-8 space-y-6">
        <div class="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-default">
          <div class="flex items-center gap-3">
            <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-inverted shadow-sm shadow-primary/25">
              <UIcon :name="activeLayer.icon" class="w-5 h-5" />
            </div>
            <div>
              <h3 class="text-lg sm:text-xl font-bold text-highlighted">
                {{ t(activeLayer.nameKey) }}
              </h3>
              <p class="text-xs font-mono text-primary font-semibold">
                {{ t(activeLayer.roleKey) }}
              </p>
            </div>
          </div>

          <div v-if="connectedLayers.length" class="flex flex-wrap items-center gap-1.5">
            <span class="text-[11px] font-mono text-muted mr-1">
              {{ t('arch.connected_to') }}:
            </span>
            <button
              v-for="conn in connectedLayers"
              :key="conn.id"
              type="button"
              class="text-[11px] font-mono px-2.5 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary hover:bg-primary/15 transition-colors cursor-pointer"
              @click="selectLayer(conn.id)"
            >
              {{ t(conn.nameKey) }}
            </button>
          </div>
        </div>

        <p class="text-sm text-default leading-relaxed">
          {{ t(activeLayer.summaryKey) }}
        </p>

        <!-- Responsibilities -->
        <div class="space-y-2.5">
          <h4 class="text-xs font-mono font-bold uppercase tracking-wider text-muted">
            {{ t('arch.responsibilities_label') }}
          </h4>
          <ul class="space-y-2">
            <li
              v-for="rKey in activeLayer.responsibilitiesKeys"
              :key="rKey"
              class="flex items-start gap-2.5 text-sm text-default"
            >
              <UIcon name="i-lucide-check-circle-2" class="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>{{ t(rKey) }}</span>
            </li>
          </ul>
        </div>

        <!-- Trade-off / Design Decision -->
        <div class="rounded-xl border border-primary/25 bg-primary/5 p-4 space-y-1.5">
          <p class="text-xs font-mono font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
            <UIcon name="i-lucide-sparkles" class="w-3.5 h-3.5" />
            <span>{{ t('arch.tradeoff_label') }}</span>
          </p>
          <p class="text-xs sm:text-sm text-default leading-relaxed">
            {{ t(activeLayer.tradeoffKey) }}
          </p>
        </div>

        <!-- Stack -->
        <div class="space-y-2">
          <h4 class="text-xs font-mono font-bold uppercase tracking-wider text-muted">
            {{ t('arch.stack_label') }}
          </h4>
          <div class="flex flex-wrap gap-1.5">
            <UBadge
              v-for="tech in activeLayer.tech"
              :key="tech"
              color="primary"
              variant="subtle"
              size="sm"
              class="font-mono"
            >
              {{ tech }}
            </UBadge>
          </div>
        </div>

        <!-- Code Snippet -->
        <div class="space-y-2">
          <div class="flex items-center justify-between gap-2">
            <h4 class="text-xs font-mono font-bold uppercase tracking-wider text-muted">
              {{ t('arch.code_label') }}
            </h4>
            <div class="flex items-center gap-2">
              <UBadge color="neutral" variant="subtle" size="xs" class="font-mono uppercase">
                {{ activeLayer.codeLang }}
              </UBadge>
              <UButton
                color="neutral"
                variant="outline"
                size="xs"
                :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
                class="cursor-pointer"
                @click="copySnippet"
              >
                {{ copied ? t('arch.copied') : t('arch.copy_code') }}
              </UButton>
            </div>
          </div>
          <pre class="overflow-x-auto rounded-xl border border-default bg-muted/40 p-4 text-xs font-mono leading-relaxed text-highlighted"><code>{{ activeLayer.codeSnippet }}</code></pre>
        </div>
      </div>
    </div>
  </div>
</template>
