<template>
  <div class="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 pb-8 pt-6">
    <div class="relative w-full max-w-sm">
      <div class="flex items-center justify-between text-[10px] font-mono text-muted mb-2">
        <span class="flex items-center gap-1"><UIcon name="i-lucide-warehouse" class="h-3.5 w-3.5" /> HUB</span>
        <span class="flex items-center gap-1 text-primary"><UIcon name="i-lucide-truck" class="h-3.5 w-3.5" /> TRANSIT</span>
        <span class="flex items-center gap-1 text-highlighted"><UIcon name="i-lucide-calendar-check" class="h-3.5 w-3.5 text-primary" /> DELIVERY</span>
      </div>

      <div class="relative h-2 rounded-full bg-muted/60 overflow-hidden">
        <div class="absolute inset-y-0 left-0 w-2/3 rounded-full bg-primary/30" />
        <div class="anim-slide-dot absolute inset-0 flex items-center pointer-events-none">
          <span class="h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_8px_var(--ui-primary)]" />
        </div>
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
</template>
