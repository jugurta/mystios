<template>
  <div class="relative z-10 flex h-full w-full flex-col items-center justify-center px-5 py-4 gap-2.5">
    <div class="anim-float relative flex items-center gap-2 rounded-2xl border border-primary/50 bg-default/95 px-3.5 py-2 shadow-md backdrop-blur-sm">
      <span class="anim-pulse-ring absolute -inset-1 rounded-2xl border border-primary/35 pointer-events-none" />
      <UIcon name="i-lucide-cloud" class="h-5 w-5 text-primary" />
      <div class="leading-tight">
        <p class="font-mono text-[9px] font-bold text-highlighted">GCP · GKE</p>
        <p class="font-mono text-[7px] text-muted">Terraform IaC</p>
      </div>
    </div>

    <div class="flex items-center gap-2">
      <div class="anim-float-delay rounded-lg border border-default bg-default/90 px-2 py-1 font-mono text-[8px] font-semibold text-muted shadow-xs">
        HPA · 99.95%
      </div>
      <div class="anim-float rounded-lg border border-primary/30 bg-default/90 px-2 py-1 font-mono text-[8px] font-semibold text-primary shadow-xs">
        Datadog APM
      </div>
    </div>
  </div>
</template>
