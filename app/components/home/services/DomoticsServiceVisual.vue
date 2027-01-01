<template>
  <div class="relative z-10 flex h-full w-full items-center justify-center px-5 py-4">
    <div class="relative flex h-28 w-full max-w-[14rem] items-center justify-center">
      <!-- Connecting SVG lines -->
      <svg
        class="absolute inset-0 h-full w-full pointer-events-none"
        viewBox="0 0 220 112"
        fill="none"
        aria-hidden="true"
      >
        <line x1="42" y1="26" x2="110" y2="56" stroke="currentColor" stroke-width="1.5" class="text-primary/60 anim-flow-dash" />
        <line x1="178" y1="26" x2="110" y2="56" stroke="currentColor" stroke-width="1.5" class="text-primary/60 anim-flow-dash" style="animation-delay: -0.4s" />
        <line x1="110" y1="56" x2="110" y2="96" stroke="currentColor" stroke-width="1.5" class="text-primary/60 anim-flow-dash" style="animation-delay: -0.8s" />
      </svg>

      <!-- Top-left node: Light -->
      <div class="anim-float absolute left-2 top-1 flex h-8 w-8 items-center justify-center rounded-xl border border-default bg-default/95 shadow-xs">
        <UIcon name="i-lucide-lightbulb" class="h-4 w-4 text-primary" />
      </div>

      <!-- Top-right node: Temp -->
      <div class="anim-float-delay absolute right-2 top-1 flex h-8 w-8 items-center justify-center rounded-xl border border-default bg-default/95 shadow-xs">
        <UIcon name="i-lucide-thermometer" class="h-4 w-4 text-highlighted" />
      </div>

      <!-- Center hub: Smart Home -->
      <div class="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/60 bg-default/95 shadow-md">
        <span class="anim-pulse-ring absolute -inset-1 rounded-2xl border border-primary/40 pointer-events-none" />
        <UIcon name="i-lucide-home" class="h-5 w-5 text-primary" />
      </div>

      <!-- Bottom node: Security -->
      <div class="anim-float absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-full border border-primary/30 bg-default/95 px-2.5 py-0.5 shadow-xs">
        <UIcon name="i-lucide-shield-check" class="h-3 w-3 text-primary" />
        <span class="font-mono text-[8px] font-semibold text-highlighted">AUTO</span>
      </div>
    </div>
  </div>
</template>
