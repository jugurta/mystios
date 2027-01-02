<script setup lang="ts">
import SectionHeading from '~/components/common/SectionHeading.vue'
import SectionContainer from '~/components/common/SectionContainer.vue'

defineProps<{
  embedded?: boolean
}>()

const { t } = useI18n()
const { profile } = usePortfolio()

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const isCopied = ref(false)

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    isCopied.value = true
    setTimeout(() => {
      isCopied.value = false
    }, 2500)
  } catch {
    // fallback
  }
}

function handleEmailSubmit() {
  const subject = encodeURIComponent(form.subject || `Inquiry from ${form.name || 'Portfolio Visitor'}`)
  const body = encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
  )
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
        :badge="t('contact.badge')"
        :title="t('contact.title')"
        :subtitle="t('contact.subtitle')"
      />

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
        <!-- Left: Direct Contact Information -->
        <div class="lg:col-span-5 space-y-6">
          <div class="bento-card bg-muted/20 p-6 sm:p-8 space-y-6">
            <!-- Direct Email Card -->
            <div class="space-y-2">
              <span class="text-xs font-mono uppercase tracking-wider text-muted font-semibold">
                {{ t('contact.email_label') }}
              </span>
              <div class="flex items-center justify-between gap-3 p-3 rounded-xl bg-default border border-default">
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
                  :icon="isCopied ? 'i-lucide-check' : 'i-lucide-copy'"
                  :aria-label="t('contact.copy_email')"
                  class="cursor-pointer shrink-0"
                  @click="copyEmail"
                >
                  {{ isCopied ? t('contact.copied') : t('contact.copy') }}
                </UButton>
              </div>
              <p v-if="isCopied" class="text-xs text-primary font-mono transition-opacity">
                {{ t('contact.email_copied') }}
              </p>
            </div>

            <!-- Location & Base -->
            <div class="space-y-1">
              <span class="text-xs font-mono uppercase tracking-wider text-muted font-semibold">
                {{ t('contact.location_label') }}
              </span>
              <p class="text-sm font-medium text-highlighted flex items-center gap-2">
                <UIcon name="i-lucide-map-pin" class="w-4 h-4 text-primary" />
                {{ profile.location }} · MYSTIOS
              </p>
            </div>

            <!-- Social Profiles -->
            <div class="space-y-2">
              <span class="text-xs font-mono uppercase tracking-wider text-muted font-semibold">
                {{ t('contact.social_label') }}
              </span>
              <div class="flex flex-col gap-2 pt-1">
                <a
                  :href="profile.socials.linkedin"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center justify-between p-3 rounded-xl bg-default border border-default hover:border-primary/50 transition-colors text-xs font-medium"
                >
                  <span class="flex items-center gap-2 text-highlighted font-semibold">
                    <UIcon name="i-simple-icons-linkedin" class="w-4 h-4 text-[#0A66C2]" />
                    LinkedIn
                  </span>
                  <UIcon name="i-lucide-external-link" class="w-3.5 h-3.5 text-muted" />
                </a>

                <a
                  :href="profile.socials.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center justify-between p-3 rounded-xl bg-default border border-default hover:border-primary/50 transition-colors text-xs font-medium"
                >
                  <span class="flex items-center gap-2 text-highlighted font-semibold">
                    <UIcon name="i-simple-icons-github" class="w-4 h-4 text-highlighted" />
                    GitHub
                  </span>
                  <UIcon name="i-lucide-external-link" class="w-3.5 h-3.5 text-muted" />
                </a>

                <a
                  :href="profile.socials.medium"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center justify-between p-3 rounded-xl bg-default border border-default hover:border-primary/50 transition-colors text-xs font-medium"
                >
                  <span class="flex items-center gap-2 text-highlighted font-semibold">
                    <UIcon name="i-simple-icons-medium" class="w-4 h-4 text-highlighted" />
                    Medium
                  </span>
                  <UIcon name="i-lucide-external-link" class="w-3.5 h-3.5 text-muted" />
                </a>
              </div>
            </div>

            <p class="text-xs text-muted font-mono pt-2 border-t border-default">
              {{ t('contact.response_time') }}
            </p>
          </div>
        </div>

        <!-- Right: Message Drafter Form -->
        <div class="lg:col-span-7">
          <form
            class="bento-card bg-muted/10 p-6 sm:p-8 space-y-4"
            @submit.prevent="handleEmailSubmit"
          >
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <UFormField :label="t('contact.form_name')">
                <UInput
                  v-model="form.name"
                  :placeholder="t('contact.form_name_placeholder')"
                  class="w-full"
                  required
                />
              </UFormField>

              <UFormField :label="t('contact.form_email')">
                <UInput
                  v-model="form.email"
                  type="email"
                  :placeholder="t('contact.form_email_placeholder')"
                  class="w-full"
                  required
                />
              </UFormField>
            </div>

            <UFormField :label="t('contact.form_subject')">
              <UInput
                v-model="form.subject"
                :placeholder="t('contact.form_subject_placeholder')"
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

            <div class="space-y-2 pt-2">
              <UButton
                type="submit"
                color="primary"
                variant="solid"
                size="lg"
                icon="i-lucide-send"
                class="w-full sm:w-auto cursor-pointer"
              >
                {{ t('contact.send_button') }}
              </UButton>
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
