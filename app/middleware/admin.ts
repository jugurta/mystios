export default defineNuxtRouteMiddleware(async () => {
  const localePath = useLocalePath()
  const requestFetch = useRequestFetch()

  try {
    const res = await requestFetch<{ authenticated: boolean }>('/api/auth/me')
    if (!res?.authenticated) {
      return navigateTo(localePath('/admin/login'))
    }
  } catch {
    return navigateTo(localePath('/admin/login'))
  }
})
