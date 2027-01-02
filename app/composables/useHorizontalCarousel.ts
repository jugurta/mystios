import type { ComputedRef, Ref } from 'vue'

export function useHorizontalCarousel<T>(items: Ref<T[]> | ComputedRef<T[]>) {
  const carouselRef = ref<HTMLElement | null>(null)
  const activeIndex = ref(0)
  const canScrollPrev = ref(false)
  const canScrollNext = ref(true)

  function updateCarouselState() {
    const el = carouselRef.value
    if (!el) return
    canScrollPrev.value = el.scrollLeft > 4
    canScrollNext.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 4

    const slides = el.querySelectorAll('li')
    const firstSlide = slides[0]
    if (firstSlide) {
      const secondSlide = slides[1]
      const slideStep = secondSlide
        ? secondSlide.offsetLeft - firstSlide.offsetLeft
        : firstSlide.getBoundingClientRect().width + 16
      if (slideStep > 0) {
        activeIndex.value = Math.min(
          Math.max(0, items.value.length - 1),
          Math.max(0, Math.round(el.scrollLeft / slideStep))
        )
      }
    }
  }

  function scrollToSlide(index: number) {
    const el = carouselRef.value
    if (!el) return
    const slides = el.querySelectorAll('li')
    const target = slides[index]
    if (target) {
      el.scrollTo({ left: target.offsetLeft, behavior: 'smooth' })
    }
    activeIndex.value = index
  }

  function scrollPrev() {
    scrollToSlide(Math.max(0, activeIndex.value - 1))
  }

  function scrollNext() {
    scrollToSlide(Math.min(items.value.length - 1, activeIndex.value + 1))
  }

  watch(items, () => {
    nextTick(() => {
      if (carouselRef.value) carouselRef.value.scrollLeft = 0
      activeIndex.value = 0
      updateCarouselState()
    })
  })

  onMounted(() => {
    updateCarouselState()
    window.addEventListener('resize', updateCarouselState)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', updateCarouselState)
  })

  return {
    carouselRef,
    activeIndex,
    canScrollPrev,
    canScrollNext,
    updateCarouselState,
    scrollToSlide,
    scrollPrev,
    scrollNext
  }
}
