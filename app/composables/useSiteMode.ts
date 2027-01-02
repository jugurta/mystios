export type SiteMode = 'company' | 'developer'

export function useSiteMode() {
  const route = useRoute()
  const mode = useState<SiteMode>('mystios-site-mode', () =>
    route.path.endsWith('/developer') ||
    route.path.endsWith('/experience') ||
    route.query.mode === 'developer'
      ? 'developer'
      : 'company'
  )

  const isCompany = computed(() => mode.value === 'company')
  const isDeveloper = computed(() => mode.value === 'developer')

  function setMode(next: SiteMode) {
    mode.value = next
  }

  function toggleMode() {
    mode.value = mode.value === 'company' ? 'developer' : 'company'
  }

  return {
    mode,
    isCompany,
    isDeveloper,
    setMode,
    toggleMode
  }
}
