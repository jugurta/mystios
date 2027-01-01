<template>
  <div class="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 pb-7 pt-5">
    <div class="relative grid w-full max-w-sm grid-cols-[auto_1fr_auto] items-center gap-0">
      <svg
        class="absolute inset-0 h-full w-full pointer-events-none"
        viewBox="0 0 320 120"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path d="M 62 32 C 98 32, 102 60, 126 60" stroke="currentColor" stroke-width="1.5" class="text-primary/20" />
        <path d="M 62 88 C 98 88, 102 60, 126 60" stroke="currentColor" stroke-width="1.5" class="text-primary/20" />
        <path d="M 194 60 C 218 60, 222 32, 258 32" stroke="currentColor" stroke-width="1.5" class="text-primary/20" />
        <path d="M 194 60 C 218 60, 222 88, 258 88" stroke="currentColor" stroke-width="1.5" class="text-primary/20" />

        <path d="M 62 32 C 98 32, 102 60, 126 60" stroke="currentColor" stroke-width="2" class="text-primary/80 anim-flow-dash" />
        <path d="M 62 88 C 98 88, 102 60, 126 60" stroke="currentColor" stroke-width="2" class="text-primary/80 anim-flow-dash" style="animation-delay: -0.5s" />

        <path d="M 194 60 C 218 60, 222 32, 258 32" stroke="currentColor" stroke-width="2" class="text-highlighted/60 anim-flow-dash" style="animation-delay: -0.3s" />
        <path d="M 194 60 C 218 60, 222 88, 258 88" stroke="currentColor" stroke-width="2" class="text-highlighted/60 anim-flow-dash" style="animation-delay: -0.8s" />
      </svg>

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

      <div class="relative z-10 flex items-center justify-center">
        <div class="anim-float relative flex flex-col items-center justify-center rounded-2xl border border-primary/60 bg-default/95 px-3.5 py-2.5 shadow-md backdrop-blur-sm">
          <span class="anim-pulse-ring absolute -inset-1 rounded-2xl border border-primary/40 pointer-events-none" />
          <UIcon name="i-lucide-calculator" class="h-5 w-5 text-primary" />
          <span class="mt-1 font-mono text-[9px] font-bold tracking-wider text-highlighted">BILLING</span>
          <span class="mt-0.5 rounded-full bg-primary/10 px-1.5 py-0.5 font-mono text-[7px] font-semibold text-primary">VAT · 20%</span>
        </div>
      </div>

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
</template>
