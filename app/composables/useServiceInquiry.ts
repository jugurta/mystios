import type { ServiceId } from '~/data/company'

export function useServiceInquiry() {
  const selectedServices = useState<ServiceId[]>('mystios-selected-services', () => ['web'])

  function toggleService(id: ServiceId) {
    if (selectedServices.value.includes(id)) {
      if (selectedServices.value.length > 1) {
        selectedServices.value = selectedServices.value.filter(s => s !== id)
      }
    } else {
      selectedServices.value = [...selectedServices.value, id]
    }
  }

  function selectOnlyService(id: ServiceId) {
    selectedServices.value = [id]
  }

  return {
    selectedServices,
    toggleService,
    selectOnlyService
  }
}
