<template>
  <div class="relative z-10 flex h-full w-full items-center justify-center px-5 py-4">
    <div class="relative flex w-full max-w-[15rem] items-center justify-between gap-2">
      <svg
        class="absolute inset-x-7 top-1/2 -translate-y-1/2 w-[calc(100%-3.5rem)] h-2 pointer-events-none"
        viewBox="0 0 200 8"
        fill="none"
        aria-hidden="true"
      >
        <line x1="0" y1="4" x2="200" y2="4" stroke="currentColor" stroke-width="2" class="text-primary/70 anim-flow-dash" />
      </svg>

      <div class="anim-float relative flex flex-col items-center gap-1 rounded-xl border border-default bg-default/95 px-2.5 py-2 shadow-sm backdrop-blur-sm">
        <UIcon name="i-lucide-database" class="h-4 w-4 text-highlighted" />
        <span class="font-mono text-[8px] font-semibold text-muted">RAG</span>
      </div>

      <div class="anim-float-delay relative flex flex-col items-center gap-1 rounded-2xl border border-primary/60 bg-default/95 px-3 py-2.5 shadow-md backdrop-blur-sm">
        <span class="anim-pulse-ring absolute -inset-1 rounded-2xl border border-primary/40 pointer-events-none" />
        <UIcon name="i-lucide-sparkles" class="h-5 w-5 text-primary" />
        <span class="font-mono text-[8px] font-bold text-primary">AI AGENT</span>
      </div>

      <div class="anim-float relative flex flex-col items-center gap-1 rounded-xl border border-default bg-default/95 px-2.5 py-2 shadow-sm backdrop-blur-sm">
        <UIcon name="i-lucide-workflow" class="h-4 w-4 text-primary" />
        <span class="font-mono text-[8px] font-semibold text-muted">MCP</span>
      </div>
    </div>
  </div>
</template>
