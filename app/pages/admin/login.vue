<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { isConfigured, user, initAuth, signIn } = useAuth()

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const isSubmitting = ref(false)

useSeoMeta({
  title: () => t('admin.login_title'),
  robots: 'noindex, nofollow'
})

onMounted(async () => {
  if (isConfigured.value) {
    const existing = await initAuth()
    if (existing) {
      await navigateTo(localePath('/admin'))
    }
  }
})

async function handleSubmit() {
  errorMessage.value = ''
  isSubmitting.value = true
  try {
    const { error } = await signIn(email.value.trim(), password.value)
    if (error) {
      errorMessage.value = error
      return
    }
    if (user.value) {
      await navigateTo(localePath('/admin'))
    }
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section class="py-20 min-h-[75vh] flex items-center">
    <UContainer class="max-w-md w-full">
      <div class="rounded-2xl border border-default bg-default p-6 sm:p-8 shadow-sm space-y-6">
        <div class="space-y-2 text-center">
          <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/25">
            <UIcon name="i-lucide-lock" class="w-6 h-6" />
          </div>
          <h1 class="text-2xl font-bold text-highlighted">
            {{ t('admin.login_title') }}
          </h1>
          <p class="text-sm text-muted">
            {{ t('admin.login_subtitle') }}
          </p>
        </div>

        <UAlert
          v-if="!isConfigured"
          color="warning"
          variant="subtle"
          icon="i-lucide-info"
          :description="t('admin.not_configured')"
        />

        <UAlert
          v-if="errorMessage"
          color="error"
          variant="subtle"
          icon="i-lucide-x"
          :description="errorMessage"
        />

        <form class="space-y-4" @submit.prevent="handleSubmit">
          <UFormField :label="t('admin.email')">
            <UInput
              v-model="email"
              type="email"
              autocomplete="email"
              placeholder="admin@mystios.dev"
              class="w-full"
              :disabled="!isConfigured || isSubmitting"
              required
            />
          </UFormField>

          <UFormField :label="t('admin.password')">
            <UInput
              v-model="password"
              type="password"
              autocomplete="current-password"
              placeholder="••••••••"
              class="w-full"
              :disabled="!isConfigured || isSubmitting"
              required
            />
          </UFormField>

          <UButton
            type="submit"
            color="primary"
            variant="solid"
            size="lg"
            block
            :loading="isSubmitting"
            :disabled="!isConfigured"
            class="cursor-pointer"
          >
            {{ t('admin.sign_in') }}
          </UButton>
        </form>
      </div>
    </UContainer>
  </section>
</template>
