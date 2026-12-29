export function useFloatingAssistant() {
  const isOpen = useState<boolean>('floating-assistant-open', () => false)
  const isShy = useState<boolean>('floating-assistant-shy', () => false)
  const isAsleep = useState<boolean>('floating-assistant-asleep', () => false)

  function open() {
    isAsleep.value = false
    isShy.value = false
    isOpen.value = true
  }

  function close() {
    isOpen.value = false
  }

  function toggle() {
    if (isAsleep.value) {
      open()
      return
    }
    if (isShy.value) {
      isShy.value = false
      isOpen.value = true
      return
    }
    isOpen.value = !isOpen.value
  }

  function hideAtEdge() {
    isOpen.value = false
    isShy.value = true
  }

  function goToSleep() {
    isOpen.value = false
    isShy.value = false
    isAsleep.value = true
  }

  function wakeUp() {
    isAsleep.value = false
    isShy.value = false
  }

  return {
    isOpen,
    isShy,
    isAsleep,
    open,
    close,
    toggle,
    hideAtEdge,
    goToSleep,
    wakeUp
  }
}
