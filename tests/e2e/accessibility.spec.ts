import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const ROUTES = [
  '/en',
  '/fr',
  '/en/developer',
  '/en/services',
  '/en/projects',
  '/en/experience',
  '/en/skills',
  '/en/contact',
  '/en/blog',
  '/en/ai',
  '/en/cv'
]

test.describe('Accessibility (WCAG 2.1 AA)', () => {
  for (const route of ROUTES) {
    test(`${route} has no critical or serious axe violations`, async ({ page }) => {
      await page.goto(route, { waitUntil: 'networkidle' })
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze()

      const blockingViolations = results.violations.filter(
        v => v.impact === 'critical' || v.impact === 'serious'
      )

      expect(
        blockingViolations,
        JSON.stringify(blockingViolations, null, 2)
      ).toEqual([])
    })
  }

  test('skip-to-main-content link is keyboard accessible on /en', async ({ page }) => {
    await page.goto('/en', { waitUntil: 'networkidle' })
    await page.keyboard.press('Tab')

    const focused = page.locator(':focus')
    await expect(focused).toHaveAttribute('href', '#main-content')

    await page.keyboard.press('Enter')
    await expect(page.locator('#main-content')).toBeAttached()
  })
})
