export function useSupabaseStatus() {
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

  return { isConfigured }
}
