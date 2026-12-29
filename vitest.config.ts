import { defineVitestConfig } from '@nuxt/test-utils/config'

export default defineVitestConfig({
  test: {
    environment: 'nuxt',
    globals: true,
    exclude: ['tests/e2e/**', 'node_modules/**', '.nuxt/**', '.output/**'],
    hookTimeout: 35000,
    testTimeout: 20000
  }
})
