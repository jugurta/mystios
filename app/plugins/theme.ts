export default defineNuxtPlugin(() => {
  const { backgroundCss, currentBackground, setBackgroundColor } = useThemeCustomizer()
  const backgroundCookie = useCookie<string>('portfolio-bg-color')

  // On statically generated pages, payload state starts at 'default';
  // restore the persisted user cookie on client startup.
  if (import.meta.client && backgroundCookie.value && backgroundCookie.value !== currentBackground.value) {
    setBackgroundColor(backgroundCookie.value)
  }

  useHead({
    style: [
      {
        id: 'portfolio-bg-theme',
        innerHTML: backgroundCss
      }
    ]
  })
})
