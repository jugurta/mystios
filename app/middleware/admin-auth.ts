export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return

  const localePath = useLocalePath()
  const { isConfigured, user } = useAuth()
  if (!isConfigured.value) {
    return navigateTo(localePath('/admin/login'))
  }

  if (!user.value) {
    return navigateTo(localePath('/admin/login'))
  }
})
