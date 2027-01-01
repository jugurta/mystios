<template>
  <div class="relative z-10 flex h-full w-full items-center justify-center pb-4">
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
</template>
