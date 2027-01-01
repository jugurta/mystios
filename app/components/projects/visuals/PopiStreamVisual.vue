<template>
  <div class="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 pb-8 pt-6">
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
</template>
