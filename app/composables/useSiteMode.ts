export type SiteMode = 'company' | 'developer'

export function useSiteMode() {
  const mode = useState<SiteMode>('mystios-site-mode', () => 'company')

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
