<template>
  <div class="relative z-10 flex h-full w-full items-center justify-center px-5 py-4">
    <div class="anim-float relative w-full max-w-[14rem] rounded-xl border border-default bg-default/95 p-2.5 shadow-md backdrop-blur-sm">
      <!-- Mini browser bar -->
      <div class="mb-2 flex items-center justify-between border-b border-default/60 pb-1.5">
        <div class="flex items-center gap-1">
          <span class="h-1.5 w-1.5 rounded-full bg-primary/70 animate-pulse" />
          <span class="h-1.5 w-1.5 rounded-full bg-muted/60" />
          <span class="h-1.5 w-1.5 rounded-full bg-muted/40" />
        </div>
        <div class="h-1.5 w-14 rounded-full bg-muted/50" />
      </div>

      <!-- Animated layout blocks -->
      <div class="grid grid-cols-3 gap-1.5">
        <div class="col-span-2 h-8 rounded-md bg-primary/15 border border-primary/30 p-1.5 flex flex-col justify-center gap-1">
          <div class="h-1.5 w-10 rounded-full bg-primary/60" />
          <div class="h-1 w-6 rounded-full bg-primary/35" />
        </div>
        <div class="h-8 rounded-md bg-muted/40 border border-default/60 flex items-center justify-center">
          <UIcon name="i-lucide-palette" class="h-3.5 w-3.5 text-primary animate-pulse" />
        </div>
        <div class="h-5 rounded-md bg-muted/35 border border-default/50" />
        <div class="h-5 rounded-md bg-primary/10 border border-primary/25" />
        <div class="h-5 rounded-md bg-muted/35 border border-default/50" />
      </div>
    </div>
  </div>
</template>
