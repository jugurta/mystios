<template>
  <div class="relative z-10 flex h-full w-full flex-col items-center justify-center px-5 py-4 gap-3">
    <div class="relative flex w-full max-w-[15rem] items-center justify-between">
      <svg
        class="absolute inset-x-6 top-1/2 -translate-y-1/2 w-[calc(100%-3rem)] h-2 pointer-events-none"
        viewBox="0 0 200 8"
        fill="none"
        aria-hidden="true"
      >
        <line x1="0" y1="4" x2="200" y2="4" stroke="currentColor" stroke-width="2" class="text-primary/70 anim-flow-dash" />
      </svg>

      <div class="anim-float relative flex items-center gap-1 rounded-lg border border-default bg-default/95 px-2 py-1.5 shadow-xs">
        <UIcon name="i-lucide-git-branch" class="h-3.5 w-3.5 text-highlighted" />
        <span class="font-mono text-[8px] font-semibold text-muted">TEST</span>
      </div>

      <div class="anim-float-delay relative flex items-center gap-1 rounded-lg border border-primary/40 bg-default/95 px-2 py-1.5 shadow-sm">
        <UIcon name="i-lucide-shield-check" class="h-3.5 w-3.5 text-primary" />
        <span class="font-mono text-[8px] font-semibold text-primary">GATE</span>
      </div>

      <div class="anim-float relative flex items-center gap-1 rounded-lg border border-primary/60 bg-primary/10 px-2 py-1.5 shadow-sm">
        <UIcon name="i-lucide-rocket" class="h-3.5 w-3.5 text-primary" />
        <span class="font-mono text-[8px] font-bold text-primary">PROD</span>
      </div>
    </div>

    <div class="flex items-center gap-1.5 rounded-full border border-primary/30 bg-default/90 px-2.5 py-0.5 font-mono text-[8px] text-primary shadow-xs">
      <span class="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
      <span>Zero-Downtime · CI/CD Passed</span>
    </div>
  </div>
</template>
