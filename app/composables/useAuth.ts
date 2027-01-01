export function useAuth() {
  const supabase = useSupabaseClient()
  const user = useSupabaseUser()
  const config = useRuntimeConfig()
  const isConfigured = computed(() => {
    const sb = config.public.supabase as { url?: string; key?: string } | undefined
    return Boolean(
      sb?.url &&
      sb.url !== 'https://placeholder.supabase.co' &&
      sb?.key &&
      sb.key !== 'placeholder-anon-key'
    )
  })

  async function initAuth() {
    if (!import.meta.client || !isConfigured.value) {
      return isConfigured.value ? user.value : null
    }
    const { data } = await supabase.auth.getUser()
    return data.user ?? user.value
  }

  async function signIn(email: string, password: string): Promise<{ error: string | null }> {
    if (!isConfigured.value) {
      return { error: 'Supabase is not configured.' }
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      return { error: error.message }
    }
    return { error: null }
  }

  async function signOut(): Promise<void> {
    if (isConfigured.value) {
      await supabase.auth.signOut()
    }
  }

  return {
    user,
    isConfigured,
    initAuth,
    signIn,
    signOut
  }
}
