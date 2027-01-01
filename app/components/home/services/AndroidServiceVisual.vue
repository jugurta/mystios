<template>
  <div class="relative z-10 flex h-full w-full items-center justify-center gap-4 px-5 py-4">
    <!-- Floating phone mockup -->
    <div class="anim-float relative w-20 rounded-2xl border-2 border-default bg-default/95 p-1.5 shadow-md backdrop-blur-sm">
      <div class="mx-auto mb-1.5 h-1 w-6 rounded-full bg-muted/60" />
      <div class="space-y-1.5">
        <div class="h-6 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center">
          <UIcon name="i-lucide-smartphone" class="h-3 w-3 text-primary" />
        </div>
        <div class="h-2.5 w-full rounded bg-muted/40" />
        <div class="h-2.5 w-3/4 rounded bg-primary/25 animate-pulse" />
        <div class="grid grid-cols-2 gap-1">
          <div class="h-4 rounded bg-muted/35" />
          <div class="h-4 rounded bg-primary/15" />
        </div>
      </div>
    </div>

    <!-- Floating notification chips -->
    <div class="flex flex-col gap-2">
      <div class="anim-float-delay flex items-center gap-1.5 rounded-full border border-primary/40 bg-default/90 px-2.5 py-1 shadow-xs backdrop-blur-sm">
        <span class="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
        <span class="font-mono text-[9px] font-semibold text-highlighted">Kotlin · UI</span>
      </div>
      <div class="anim-float flex items-center gap-1.5 rounded-full border border-default bg-default/90 px-2.5 py-1 shadow-xs backdrop-blur-sm">
        <UIcon name="i-lucide-zap" class="h-3 w-3 text-primary" />
        <span class="font-mono text-[9px] font-semibold text-muted">60 fps</span>
      </div>
    </div>
  </div>
</template>
