export function useTechFilter() {
  const activeTech = useState<string | null>('active-tech-filter', () => null)

  function setTechFilter(tech: string | null) {
    if (!tech || activeTech.value?.toLowerCase() === tech.toLowerCase()) {
      activeTech.value = null
    } else {
      activeTech.value = tech
    }
  }

  function clearTechFilter() {
    activeTech.value = null
  }

  function matchesTech(technologies: string[], filter: string | null = activeTech.value): boolean {
    if (!filter) return true
    const needle = filter.toLowerCase()
    return technologies.some(t => t.toLowerCase().includes(needle))
  }

  return {
    activeTech,
    setTechFilter,
    clearTechFilter,
    matchesTech
  }
}
