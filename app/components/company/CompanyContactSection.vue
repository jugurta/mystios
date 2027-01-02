<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import SectionContainer from '~/components/common/SectionContainer.vue'
import { companyServicesData } from '~/data/company'

defineProps<{
  embedded?: boolean
}>()

const { t } = useI18n()
const { profile } = usePortfolio()
const { selectedServices, toggleService } = useServiceInquiry()

const timeline = ref<'asap' | 'quarter' | 'flexible'>('quarter')

const form = reactive({
  name: '',
  company: '',
  email: '',
  message: ''
})

const isEmailCopied = ref(false)
const isBriefCopied = ref(false)

const timelineOptions = computed(() => [
  { id: 'asap' as const, label: t('company.contact.timelines.asap') },
  { id: 'quarter' as const, label: t('company.contact.timelines.quarter') },
  { id: 'flexible' as const, label: t('company.contact.timelines.flexible') }
])

const selectedServiceLabels = computed(() =>
  companyServicesData
    .filter(s => selectedServices.value.includes(s.id))
    .map(s => t(s.titleKey))
)

function buildFormattedBrief() {
  const timelineLabel = timelineOptions.value.find(o => o.id === timeline.value)?.label ?? ''
  return [
    `Name: ${form.name || 'N/A'}`,
    form.company ? `Company: ${form.company}` : null,
    `Email: ${form.email || 'N/A'}`,
    `Services: ${selectedServiceLabels.value.join(', ')}`,
    `Timeline: ${timelineLabel}`,
    '',
    'Project Overview:',
    form.message || '(No additional details yet)'
  ].filter(Boolean).join('\n')
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    isEmailCopied.value = true
    setTimeout(() => {
      isEmailCopied.value = false
    }, 2500)
  } catch {
    // ignore
  }
}

async function copyBrief() {
  try {
    await navigator.clipboard.writeText(buildFormattedBrief())
    isBriefCopied.value = true
    setTimeout(() => {
      isBriefCopied.value = false
    }, 2500)
  } catch {
    // ignore
  }
}

function handleEmailSubmit() {
  const subject = encodeURIComponent(
    `[MYSTIOS Project Inquiry] ${selectedServiceLabels.value.slice(0, 2).join(' + ')}${form.company ? ` · ${form.company}` : ''}`
  )
  const body = encodeURIComponent(buildFormattedBrief())
  window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
}
</script>

<template>
  <section
    :id="embedded ? undefined : 'contact'"
    :class="embedded ? '' : 'py-14 sm:py-20 bg-default scroll-mt-16'"
  >
    <SectionContainer :embedded="embedded">
      <SectionHeading
        v-if="!embedded"
        :badge="t('company.contact.badge')"
        :title="t('company.contact.title')"
        :subtitle="t('company.contact.subtitle')"
      />

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div class="lg:col-span-5 space-y-5">
          <div class="bento-card bg-muted/20 p-6 sm:p-7 space-y-6">
            <div class="space-y-2">
              <span class="text-xs font-mono uppercase tracking-wider text-muted font-semibold">
                {{ t('contact.email_label') }}
              </span>
              <div class="flex items-center justify-between gap-2 p-3 rounded-xl bg-default border border-default">
                <a
                  :href="`mailto:${profile.email}`"
                  class="text-xs sm:text-sm font-mono font-semibold text-highlighted hover:text-primary transition-colors truncate"
                >
                  {{ profile.email }}
                </a>
                <UButton
                  color="neutral"
                  variant="ghost"
                  size="xs"
                  :icon="isEmailCopied ? 'i-lucide-check' : 'i-lucide-copy'"
                  class="cursor-pointer shrink-0"
                  @click="copyEmail"
                >
                  {{ isEmailCopied ? t('contact.copied') : t('contact.copy') }}
                </UButton>
              </div>
              <p v-if="isEmailCopied" class="text-xs text-primary font-mono">
                {{ t('contact.email_copied') }}
              </p>
            </div>

            <div class="space-y-1.5">
              <span class="text-xs font-mono uppercase tracking-wider text-muted font-semibold">
                {{ t('contact.location_label') }}
              </span>
              <p class="text-xs sm:text-sm font-medium text-highlighted flex items-start gap-2">
                <UIcon name="i-lucide-map-pin" class="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>{{ t('company.contact.hq_label') }}</span>
              </p>
            </div>

            <div class="space-y-2.5 pt-2 border-t border-default">
              <span class="text-xs font-mono uppercase tracking-wider text-muted font-semibold">
                {{ t('company.contact.models_label') }}
              </span>
              <ul class="space-y-2 text-xs sm:text-sm text-default">
                <li class="flex items-center gap-2">
                  <UIcon name="i-lucide-check-circle-2" class="w-4 h-4 text-primary shrink-0" />
                  <span>{{ t('company.contact.model_1') }}</span>
                </li>
                <li class="flex items-center gap-2">
                  <UIcon name="i-lucide-check-circle-2" class="w-4 h-4 text-primary shrink-0" />
                  <span>{{ t('company.contact.model_2') }}</span>
                </li>
                <li class="flex items-center gap-2">
                  <UIcon name="i-lucide-check-circle-2" class="w-4 h-4 text-primary shrink-0" />
                  <span>{{ t('company.contact.model_3') }}</span>
                </li>
              </ul>
            </div>

            <p class="text-xs font-mono text-primary pt-3 border-t border-default">
              {{ t('contact.response_time') }}
            </p>
          </div>
        </div>

        <div class="lg:col-span-7">
          <form
            class="project-pane p-6 sm:p-8 space-y-6"
            @submit.prevent="handleEmailSubmit"
          >
            <div class="space-y-2.5">
              <label class="block text-xs font-mono uppercase tracking-wider font-semibold text-highlighted">
                {{ t('company.contact.services_select_label') }}
              </label>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="service in companyServicesData"
                  :key="service.id"
                  type="button"
                  :aria-pressed="selectedServices.includes(service.id)"
                  class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-150 cursor-pointer"
                  :class="selectedServices.includes(service.id)
                    ? 'border-primary bg-primary/15 text-primary font-semibold shadow-2xs'
                    : 'border-default bg-default/70 text-muted hover:text-highlighted hover:border-primary/40'"
                  @click="toggleService(service.id)"
                >
                  <UIcon :name="service.icon" class="w-3.5 h-3.5" />
                  <span>{{ t(service.titleKey) }}</span>
                </button>
              </div>
            </div>

            <div class="space-y-2">
              <label class="block text-xs font-mono uppercase tracking-wider font-semibold text-highlighted">
                {{ t('company.contact.timeline_label') }}
              </label>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  v-for="opt in timelineOptions"
                  :key="opt.id"
                  type="button"
                  :aria-pressed="timeline === opt.id"
                  class="rounded-xl border px-3 py-2 text-xs font-medium transition-all cursor-pointer text-center"
                  :class="timeline === opt.id
                    ? 'border-primary bg-primary/10 text-primary font-semibold'
                    : 'border-default bg-default/70 text-muted hover:text-highlighted'"
                  @click="timeline = opt.id"
                >
                  {{ opt.label }}
                </button>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <UFormField :label="t('contact.form_name')">
                <UInput
                  v-model="form.name"
                  :placeholder="t('contact.form_name_placeholder')"
                  class="w-full"
                  required
                />
              </UFormField>

              <UFormField :label="t('company.contact.form_company')">
                <UInput
                  v-model="form.company"
                  :placeholder="t('company.contact.form_company_placeholder')"
                  class="w-full"
                />
              </UFormField>
            </div>

            <UFormField :label="t('contact.form_email')">
              <UInput
                v-model="form.email"
                type="email"
                :placeholder="t('contact.form_email_placeholder')"
                class="w-full"
                required
              />
            </UFormField>

            <UFormField :label="t('contact.form_message')">
              <UTextarea
                v-model="form.message"
                :placeholder="t('contact.form_message_placeholder')"
                :rows="4"
                class="w-full"
                required
              />
            </UFormField>

            <div class="space-y-2.5 pt-1">
              <div class="flex flex-wrap items-center gap-3">
                <UButton
                  type="submit"
                  color="primary"
                  variant="solid"
                  size="lg"
                  icon="i-lucide-send"
                  class="rounded-full cursor-pointer shadow-sm shadow-primary/25"
                >
                  {{ t('company.contact.send_button') }}
                </UButton>

                <UButton
                  type="button"
                  color="neutral"
                  variant="outline"
                  size="lg"
                  :icon="isBriefCopied ? 'i-lucide-check' : 'i-lucide-copy'"
                  class="project-pane-btn ring-0 cursor-pointer"
                  @click="copyBrief"
                >
                  {{ isBriefCopied ? t('contact.copied') : t('company.contact.copy_brief_button') }}
                </UButton>
              </div>
              <p v-if="isBriefCopied" class="text-xs text-primary font-mono">
                {{ t('company.contact.brief_copied') }}
              </p>
              <p class="text-[11px] text-muted">
                {{ t('contact.send_hint') }}
              </p>
            </div>
          </form>
        </div>
      </div>
    </SectionContainer>
  </section>
</template>
