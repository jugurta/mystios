<template>
  <div class="relative z-10 flex h-full w-full items-center justify-center">
    <div class="relative flex h-28 w-28 items-center justify-center">
      <div class="anim-orbit absolute inset-0 rounded-full border border-dashed border-default" />
      <div class="absolute inset-3.5 rounded-full border border-primary/40 bg-primary/5" />
      <div class="relative flex h-14 w-14 flex-col items-center justify-center rounded-full border border-primary/60 bg-default/95 shadow-md">
        <span class="anim-pulse-ring absolute -inset-1 rounded-full border border-primary/40 pointer-events-none" />
        <UIcon name="i-lucide-hexagon" class="h-5 w-5 text-primary" />
        <span class="font-mono text-[7px] font-bold text-primary">DOMAIN</span>
      </div>
    </div>
  </div>
</template>
