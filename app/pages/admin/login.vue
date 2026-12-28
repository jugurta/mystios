<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('admin.login_title')
})

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const loading = ref(false)

async function handleLogin() {
  errorMessage.value = ''
  loading.value = true
  try {
    await $fetch('/api/auth/login', {
      method: 'POST',
      body: {
        email: email.value,
        password: password.value
      }
    })
    await navigateTo(localePath('/admin'))
  } catch (err: unknown) {
    const fetchErr = err as { data?: { statusMessage?: string }; statusMessage?: string }
    errorMessage.value = fetchErr?.data?.statusMessage || fetchErr?.statusMessage || t('admin.login_error')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="py-20 min-h-[75vh] flex items-center justify-center">
    <UContainer class="max-w-md w-full">
      <div class="rounded-2xl border border-default bg-default p-6 sm:p-8 shadow-sm space-y-6">
        <div class="text-center space-y-2">
          <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <UIcon name="i-lucide-lock" class="w-6 h-6" />
          </div>
          <h1 class="text-2xl font-extrabold text-highlighted">
            {{ t('admin.login_title') }}
          </h1>
          <p class="text-sm text-muted">
            {{ t('admin.login_subtitle') }}
          </p>
        </div>

        <UAlert
          v-if="errorMessage"
          color="error"
          variant="subtle"
          icon="i-lucide-info"
          :title="errorMessage"
        />

        <form class="space-y-4" @submit.prevent="handleLogin">
          <div class="space-y-1.5">
            <label for="admin-email" class="text-xs font-semibold text-highlighted">
              {{ t('admin.email_label') }}
            </label>
            <UInput
              id="admin-email"
              v-model="email"
              type="email"
              required
              autocomplete="username"
              placeholder="you@example.com"
              size="md"
              class="w-full"
            />
          </div>

          <div class="space-y-1.5">
            <label for="admin-password" class="text-xs font-semibold text-highlighted">
              {{ t('admin.password_label') }}
            </label>
            <UInput
              id="admin-password"
              v-model="password"
              type="password"
              required
              autocomplete="current-password"
              placeholder="••••••••"
              size="md"
              class="w-full"
            />
          </div>

          <UButton
            type="submit"
            color="primary"
            block
            size="md"
            :loading="loading"
            icon="i-lucide-lock"
          >
            {{ t('admin.sign_in') }}
          </UButton>
        </form>
      </div>
    </UContainer>
  </section>
</template>
