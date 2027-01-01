<template>
  <div class="relative z-10 flex h-full w-full items-center justify-center px-4 pb-7 pt-5">
    <div class="relative grid w-full max-w-sm grid-cols-[auto_1fr_auto] items-center gap-0">
      <svg
        class="absolute inset-0 h-full w-full pointer-events-none"
        viewBox="0 0 320 140"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path d="M 52 24 C 95 24, 98 70, 126 70" stroke="currentColor" stroke-width="1.5" class="text-primary/20" />
        <path d="M 52 70 L 126 70" stroke="currentColor" stroke-width="1.5" class="text-primary/20" />
        <path d="M 52 116 C 95 116, 98 70, 126 70" stroke="currentColor" stroke-width="1.5" class="text-primary/20" />
        <path d="M 194 70 C 222 70, 225 24, 268 24" stroke="currentColor" stroke-width="1.5" class="text-primary/20" />
        <path d="M 194 70 L 268 70" stroke="currentColor" stroke-width="1.5" class="text-primary/20" />
        <path d="M 194 70 C 222 70, 225 116, 268 116" stroke="currentColor" stroke-width="1.5" class="text-primary/20" />

        <path d="M 52 24 C 95 24, 98 70, 126 70" stroke="currentColor" stroke-width="2" class="text-primary/75 anim-flow-dash" />
        <path d="M 52 70 L 126 70" stroke="currentColor" stroke-width="2" class="text-primary/75 anim-flow-dash" style="animation-delay: -0.4s" />
        <path d="M 52 116 C 95 116, 98 70, 126 70" stroke="currentColor" stroke-width="2" class="text-primary/75 anim-flow-dash" style="animation-delay: -0.8s" />

        <path d="M 194 70 C 222 70, 225 24, 268 24" stroke="currentColor" stroke-width="2" class="text-highlighted/60 anim-flow-dash" style="animation-delay: -0.2s" />
        <path d="M 194 70 L 268 70" stroke="currentColor" stroke-width="2" class="text-highlighted/60 anim-flow-dash" style="animation-delay: -0.6s" />
        <path d="M 194 70 C 222 70, 225 116, 268 116" stroke="currentColor" stroke-width="2" class="text-highlighted/60 anim-flow-dash" style="animation-delay: -1s" />
      </svg>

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

      <div class="relative z-10 flex items-center justify-center">
        <div class="anim-float relative flex flex-col items-center justify-center rounded-2xl border border-primary/60 bg-default/95 px-3 py-3 shadow-md backdrop-blur-sm">
          <span class="anim-pulse-ring absolute -inset-1 rounded-2xl border border-primary/40 pointer-events-none" />
          <UIcon name="i-lucide-database" class="h-6 w-6 text-primary" />
          <span class="mt-1 font-mono text-[9px] font-bold tracking-wider text-highlighted">SEQUOYA</span>
          <span class="font-mono text-[7px] uppercase tracking-wider text-muted">Referential</span>
        </div>
      </div>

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
</template>
