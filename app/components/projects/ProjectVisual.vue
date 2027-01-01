<script setup lang="ts">
import type { ProjectItem } from '~/data/projects'

defineProps<{
  project: ProjectItem
}>()
</script>

<template>
  <div
    data-testid="project-visual"
    role="img"
    :aria-label="project.title"
    class="relative overflow-hidden rounded-[0.875rem] aspect-[8/5] border border-default/60 bg-gradient-to-br from-muted/50 via-default to-primary/10 dark:from-muted/30 dark:via-default/80 dark:to-primary/15 select-none"
  >
    <!-- Subtle grid & ambient glow -->
    <div class="absolute inset-0 bg-dot-grid opacity-30 text-muted pointer-events-none" />
    <div class="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-primary/15 blur-3xl pointer-events-none" />
    <div class="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-primary/10 blur-2xl pointer-events-none" />

    <!-- Scene: Kiabi Checkout & Order Flow -->
    <div
      v-if="project.id === 'kiabi-checkout'"
      class="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 pb-8 pt-6"
    >
      <div class="relative flex w-full max-w-sm items-center justify-between gap-2">
        <svg
          class="absolute inset-x-8 top-1/2 -translate-y-1/2 w-[calc(100%-4rem)] h-2 pointer-events-none"
          viewBox="0 0 240 8"
          fill="none"
          aria-hidden="true"
        >
          <line x1="0" y1="4" x2="240" y2="4" stroke="currentColor" stroke-width="2" class="text-primary/70 anim-flow-dash" />
        </svg>

        <div class="anim-float relative flex flex-col items-center gap-1.5 rounded-xl border border-default bg-default/90 px-3 py-2.5 shadow-sm backdrop-blur-sm">
          <UIcon name="i-lucide-shopping-bag" class="h-5 w-5 text-highlighted" />
          <span class="font-mono text-[10px] font-semibold text-muted">CART</span>
        </div>

        <div class="anim-float-delay relative flex flex-col items-center gap-1.5 rounded-xl border border-primary/50 bg-default/95 px-3.5 py-2.5 shadow-md backdrop-blur-sm">
          <span class="anim-pulse-ring absolute -inset-1 rounded-xl border border-primary/40 pointer-events-none" />
          <UIcon name="i-lucide-credit-card" class="h-5 w-5 text-primary" />
          <span class="font-mono text-[10px] font-semibold text-primary">CHECKOUT</span>
        </div>

        <div class="anim-float relative flex flex-col items-center gap-1.5 rounded-xl border border-default bg-default/90 px-3 py-2.5 shadow-sm backdrop-blur-sm">
          <UIcon name="i-lucide-package-check" class="h-5 w-5 text-primary" />
          <span class="font-mono text-[10px] font-semibold text-muted">ORDER</span>
        </div>
      </div>

      <div class="mt-5 flex items-center gap-2 rounded-full border border-primary/30 bg-default/80 px-3 py-1 text-[10px] font-mono text-primary backdrop-blur-sm">
        <span class="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
        <span>200 OK · Order Confirmed</span>
      </div>
    </div>

    <!-- Scene: Decathlon Dynamic Dates -->
    <div
      v-else-if="project.id === 'dynamic-dates'"
      class="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 pb-8 pt-6"
    >
      <div class="relative w-full max-w-sm">
        <div class="flex items-center justify-between text-[10px] font-mono text-muted mb-2">
          <span class="flex items-center gap-1"><UIcon name="i-lucide-warehouse" class="h-3.5 w-3.5" /> HUB</span>
          <span class="flex items-center gap-1 text-primary"><UIcon name="i-lucide-truck" class="h-3.5 w-3.5" /> TRANSIT</span>
          <span class="flex items-center gap-1 text-highlighted"><UIcon name="i-lucide-calendar-check" class="h-3.5 w-3.5 text-primary" /> DELIVERY</span>
        </div>

        <div class="relative h-2 rounded-full bg-muted/60 overflow-hidden">
          <div class="absolute inset-y-0 left-0 w-2/3 rounded-full bg-primary/30" />
          <span class="anim-slide-dot absolute top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_8px_var(--ui-primary)]" />
        </div>

        <div class="mt-5 grid grid-cols-2 gap-2.5">
          <div class="anim-float rounded-xl border border-primary/40 bg-default/90 px-3 py-2 backdrop-blur-sm shadow-sm">
            <p class="font-mono text-[9px] uppercase tracking-wider text-muted">Estimated (EDD)</p>
            <p class="mt-0.5 font-mono text-xs font-bold text-primary">D+2 · 14:00</p>
          </div>
          <div class="anim-float-delay rounded-xl border border-default bg-default/90 px-3 py-2 backdrop-blur-sm shadow-sm">
            <p class="font-mono text-[9px] uppercase tracking-wider text-muted">Contractual</p>
            <p class="mt-0.5 font-mono text-xs font-bold text-highlighted">D+3 · 18:00</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Scene: POPI Reactive Stream -->
    <div
      v-else-if="project.id === 'popi'"
      class="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 pb-8 pt-6"
    >
      <div class="relative flex w-full max-w-sm items-center justify-between">
        <svg
          class="absolute inset-x-8 top-1/2 -translate-y-1/2 w-[calc(100%-4rem)] h-2 pointer-events-none"
          viewBox="0 0 240 8"
          fill="none"
          aria-hidden="true"
        >
          <line x1="0" y1="4" x2="240" y2="4" stroke="currentColor" stroke-width="2" class="text-primary/70 anim-flow-dash" />
        </svg>

        <div class="anim-float relative flex flex-col items-center gap-1 rounded-xl border border-default bg-default/90 px-3 py-2.5 shadow-sm">
          <UIcon name="i-lucide-file-spreadsheet" class="h-5 w-5 text-highlighted" />
          <span class="font-mono text-[10px] text-muted">PO</span>
        </div>
        <div class="anim-float-delay relative flex flex-col items-center gap-1 rounded-xl border border-primary/50 bg-default/95 px-3.5 py-2.5 shadow-md">
          <span class="anim-pulse-ring absolute -inset-1 rounded-xl border border-primary/40 pointer-events-none" />
          <UIcon name="i-lucide-zap" class="h-5 w-5 text-primary" />
          <span class="font-mono text-[10px] text-primary">WEBFLUX</span>
        </div>
        <div class="anim-float relative flex flex-col items-center gap-1 rounded-xl border border-default bg-default/90 px-3 py-2.5 shadow-sm">
          <UIcon name="i-lucide-database" class="h-5 w-5 text-primary" />
          <span class="font-mono text-[10px] text-muted">REDIS</span>
        </div>
      </div>
    </div>

    <!-- Scene: Sequoya Central Product Referential -->
    <div
      v-else-if="project.id === 'sequoya'"
      class="relative z-10 flex h-full w-full items-center justify-center px-4 pb-7 pt-5"
    >
      <div class="relative grid w-full max-w-sm grid-cols-[auto_1fr_auto] items-center gap-0">
        <!-- Incoming & Outgoing SVG curves -->
        <svg
          class="absolute inset-0 h-full w-full pointer-events-none"
          viewBox="0 0 320 140"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <!-- Base subtle rails -->
          <path d="M 52 24 C 95 24, 98 70, 126 70" stroke="currentColor" stroke-width="1.5" class="text-primary/20" />
          <path d="M 52 70 L 126 70" stroke="currentColor" stroke-width="1.5" class="text-primary/20" />
          <path d="M 52 116 C 95 116, 98 70, 126 70" stroke="currentColor" stroke-width="1.5" class="text-primary/20" />

          <path d="M 194 70 C 222 70, 225 24, 268 24" stroke="currentColor" stroke-width="1.5" class="text-primary/20" />
          <path d="M 194 70 L 268 70" stroke="currentColor" stroke-width="1.5" class="text-primary/20" />
          <path d="M 194 70 C 222 70, 225 116, 268 116" stroke="currentColor" stroke-width="1.5" class="text-primary/20" />

          <!-- Incoming animated flows (left → center) -->
          <path d="M 52 24 C 95 24, 98 70, 126 70" stroke="currentColor" stroke-width="2" class="text-primary/75 anim-flow-dash" />
          <path d="M 52 70 L 126 70" stroke="currentColor" stroke-width="2" class="text-primary/75 anim-flow-dash" style="animation-delay: -0.4s" />
          <path d="M 52 116 C 95 116, 98 70, 126 70" stroke="currentColor" stroke-width="2" class="text-primary/75 anim-flow-dash" style="animation-delay: -0.8s" />

          <!-- Outgoing animated flows (center → right) -->
          <path d="M 194 70 C 222 70, 225 24, 268 24" stroke="currentColor" stroke-width="2" class="text-highlighted/60 anim-flow-dash" style="animation-delay: -0.2s" />
          <path d="M 194 70 L 268 70" stroke="currentColor" stroke-width="2" class="text-highlighted/60 anim-flow-dash" style="animation-delay: -0.6s" />
          <path d="M 194 70 C 222 70, 225 116, 268 116" stroke="currentColor" stroke-width="2" class="text-highlighted/60 anim-flow-dash" style="animation-delay: -1s" />
        </svg>

        <!-- Left: Incoming Sources -->
        <div class="relative z-10 flex flex-col justify-between gap-4">
          <div class="flex items-center gap-1 rounded-lg border border-default bg-default/90 px-2 py-1 shadow-xs backdrop-blur-sm">
            <span class="h-1.5 w-1.5 rounded-full bg-primary" />
            <span class="font-mono text-[9px] font-semibold text-highlighted">PIM</span>
          </div>
          <div class="flex items-center gap-1 rounded-lg border border-default bg-default/90 px-2 py-1 shadow-xs backdrop-blur-sm">
            <span class="h-1.5 w-1.5 rounded-full bg-primary" />
            <span class="font-mono text-[9px] font-semibold text-highlighted">ERP</span>
          </div>
          <div class="flex items-center gap-1 rounded-lg border border-default bg-default/90 px-2 py-1 shadow-xs backdrop-blur-sm">
            <span class="h-1.5 w-1.5 rounded-full bg-primary" />
            <span class="font-mono text-[9px] font-semibold text-highlighted">BUs</span>
          </div>
        </div>

        <!-- Center: Product Referential Hub -->
        <div class="relative z-10 flex items-center justify-center">
          <div class="anim-float relative flex flex-col items-center justify-center rounded-2xl border border-primary/60 bg-default/95 px-3 py-3 shadow-md backdrop-blur-sm">
            <span class="anim-pulse-ring absolute -inset-1 rounded-2xl border border-primary/40 pointer-events-none" />
            <UIcon name="i-lucide-database" class="h-6 w-6 text-primary" />
            <span class="mt-1 font-mono text-[9px] font-bold tracking-wider text-highlighted">SEQUOYA</span>
            <span class="font-mono text-[7px] uppercase tracking-wider text-muted">Referential</span>
          </div>
        </div>

        <!-- Right: Outgoing Consumers -->
        <div class="relative z-10 flex flex-col justify-between gap-4">
          <div class="flex items-center gap-1 rounded-lg border border-default bg-default/90 px-2 py-1 shadow-xs backdrop-blur-sm">
            <span class="font-mono text-[9px] font-semibold text-highlighted">WEB</span>
            <span class="h-1.5 w-1.5 rounded-full bg-primary/70" />
          </div>
          <div class="flex items-center gap-1 rounded-lg border border-default bg-default/90 px-2 py-1 shadow-xs backdrop-blur-sm">
            <span class="font-mono text-[9px] font-semibold text-highlighted">POS</span>
            <span class="h-1.5 w-1.5 rounded-full bg-primary/70" />
          </div>
          <div class="flex items-center gap-1 rounded-lg border border-default bg-default/90 px-2 py-1 shadow-xs backdrop-blur-sm">
            <span class="font-mono text-[9px] font-semibold text-highlighted">API</span>
            <span class="h-1.5 w-1.5 rounded-full bg-primary/70" />
          </div>
        </div>
      </div>
    </div>

    <!-- Scene: SpikEELabs Billing & Tax Calculation Flow -->
    <div
      v-else-if="project.id === 'spikeelabs'"
      class="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 pb-7 pt-5"
    >
      <div class="relative grid w-full max-w-sm grid-cols-[auto_1fr_auto] items-center gap-0">
        <!-- Incoming & Outgoing money flow lines -->
        <svg
          class="absolute inset-0 h-full w-full pointer-events-none"
          viewBox="0 0 320 120"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <!-- Base rails -->
          <path d="M 62 32 C 98 32, 102 60, 126 60" stroke="currentColor" stroke-width="1.5" class="text-primary/20" />
          <path d="M 62 88 C 98 88, 102 60, 126 60" stroke="currentColor" stroke-width="1.5" class="text-primary/20" />
          <path d="M 194 60 C 218 60, 222 32, 258 32" stroke="currentColor" stroke-width="1.5" class="text-primary/20" />
          <path d="M 194 60 C 218 60, 222 88, 258 88" stroke="currentColor" stroke-width="1.5" class="text-primary/20" />

          <!-- Incoming animated money flows -->
          <path d="M 62 32 C 98 32, 102 60, 126 60" stroke="currentColor" stroke-width="2" class="text-primary/80 anim-flow-dash" />
          <path d="M 62 88 C 98 88, 102 60, 126 60" stroke="currentColor" stroke-width="2" class="text-primary/80 anim-flow-dash" style="animation-delay: -0.5s" />

          <!-- Outgoing animated payout/tax flows -->
          <path d="M 194 60 C 218 60, 222 32, 258 32" stroke="currentColor" stroke-width="2" class="text-highlighted/60 anim-flow-dash" style="animation-delay: -0.3s" />
          <path d="M 194 60 C 218 60, 222 88, 258 88" stroke="currentColor" stroke-width="2" class="text-highlighted/60 anim-flow-dash" style="animation-delay: -0.8s" />
        </svg>

        <!-- Left: Incoming Money -->
        <div class="relative z-10 flex flex-col justify-between gap-5">
          <div class="anim-float flex items-center gap-1 rounded-lg border border-primary/40 bg-default/90 px-2 py-1.5 shadow-xs backdrop-blur-sm">
            <UIcon name="i-lucide-arrow-down-left" class="h-3 w-3 text-primary" />
            <span class="font-mono text-[9px] font-bold text-highlighted">€€€</span>
          </div>
          <div class="anim-float-delay flex items-center gap-1 rounded-lg border border-default bg-default/90 px-2 py-1.5 shadow-xs backdrop-blur-sm">
            <UIcon name="i-lucide-receipt" class="h-3 w-3 text-primary" />
            <span class="font-mono text-[9px] font-semibold text-highlighted">INV</span>
          </div>
        </div>

        <!-- Center: Billing & Tax Calculation Engine -->
        <div class="relative z-10 flex items-center justify-center">
          <div class="anim-float relative flex flex-col items-center justify-center rounded-2xl border border-primary/60 bg-default/95 px-3.5 py-2.5 shadow-md backdrop-blur-sm">
            <span class="anim-pulse-ring absolute -inset-1 rounded-2xl border border-primary/40 pointer-events-none" />
            <UIcon name="i-lucide-calculator" class="h-5 w-5 text-primary" />
            <span class="mt-1 font-mono text-[9px] font-bold tracking-wider text-highlighted">BILLING</span>
            <span class="mt-0.5 rounded-full bg-primary/10 px-1.5 py-0.5 font-mono text-[7px] font-semibold text-primary">VAT · 20%</span>
          </div>
        </div>

        <!-- Right: Outgoing Settlement & Tax -->
        <div class="relative z-10 flex flex-col justify-between gap-5">
          <div class="anim-float-delay flex items-center gap-1 rounded-lg border border-default bg-default/90 px-2 py-1.5 shadow-xs backdrop-blur-sm">
            <span class="font-mono text-[9px] font-semibold text-highlighted">NET</span>
            <UIcon name="i-lucide-arrow-up-right" class="h-3 w-3 text-primary" />
          </div>
          <div class="anim-float flex items-center gap-1 rounded-lg border border-default bg-default/90 px-2 py-1.5 shadow-xs backdrop-blur-sm">
            <span class="font-mono text-[9px] font-semibold text-highlighted">TAX</span>
            <UIcon name="i-lucide-landmark" class="h-3 w-3 text-primary" />
          </div>
        </div>
      </div>

      <div class="mt-3 flex items-center gap-1.5 rounded-full border border-primary/30 bg-default/80 px-2.5 py-0.5 font-mono text-[9px] text-primary backdrop-blur-sm">
        <span class="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
        <span>Σ Subtotal + Tax = Settled</span>
      </div>
    </div>

    <!-- Scene: Clean / Hexagonal Architecture -->
    <div
      v-else-if="project.id === 'cleanarchitecture' || project.id === 'hexagonal'"
      class="relative z-10 flex h-full w-full items-center justify-center pb-4"
    >
      <div class="relative flex h-36 w-36 items-center justify-center">
        <div class="anim-orbit absolute inset-0 rounded-full border border-dashed border-default" />
        <div class="absolute inset-4 rounded-full border border-primary/40 bg-primary/5" />
        <div class="relative flex h-16 w-16 flex-col items-center justify-center rounded-full border border-primary/60 bg-default/95 shadow-md">
          <span class="anim-pulse-ring absolute -inset-1 rounded-full border border-primary/40 pointer-events-none" />
          <UIcon name="i-lucide-hexagon" class="h-6 w-6 text-primary" />
          <span class="font-mono text-[8px] font-bold text-primary">CORE</span>
        </div>
      </div>
    </div>

    <!-- Scene: OpenAPI / Default -->
    <div
      v-else
      class="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 pb-8 pt-6"
    >
      <div class="anim-float relative flex items-center gap-3 rounded-2xl border border-default bg-default/90 px-4 py-3 shadow-sm backdrop-blur-sm">
        <span class="anim-pulse-ring absolute -inset-1 rounded-2xl border border-primary/30 pointer-events-none" />
        <UIcon name="i-lucide-braces" class="h-6 w-6 text-primary" />
        <div class="space-y-1">
          <div class="h-2 w-20 rounded-full bg-primary/50" />
          <div class="h-2 w-14 rounded-full bg-muted/60" />
        </div>
      </div>
    </div>

    <!-- Bottom-left Org label -->
    <span class="absolute bottom-3 left-3 z-20 rounded-full border border-default/60 bg-default/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-highlighted backdrop-blur-sm">
      {{ project.clientOrOrg || 'Open Source' }}
    </span>

    <!-- Top-right overlay slot (category badge) -->
    <div class="absolute top-3 right-3 z-20">
      <slot />
    </div>
  </div>
</template>
