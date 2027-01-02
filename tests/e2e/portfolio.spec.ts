import { test, expect } from '@playwright/test'

test.describe('Portfolio core routes', () => {
  test('loads English homepage with hero and navigation', async ({ page }) => {
    await page.goto('/en')
    await expect(page).toHaveTitle(/Jugurtha/i)
    await expect(page.locator('header')).toBeVisible()
    await expect(page.locator('h1').first()).toBeVisible()
  })

  test('loads French homepage with localized content', async ({ page }) => {
    await page.goto('/fr')
    await expect(page.locator('html')).toHaveAttribute('lang', /fr/i)
    await expect(page.locator('header')).toBeVisible()
    await expect(page.locator('h1').first()).toBeVisible()
  })

  test('loads projects archive and renders project cards', async ({ page }) => {
    await page.goto('/en/projects')
    await expect(page.locator('h1').first()).toBeVisible()
    await expect(page.getByText(/POPI|Sequoya|spikeelabs/i).first()).toBeVisible()
  })

  test('loads dedicated experience, skills, contact, blog, and services pages', async ({ page }) => {
    await page.goto('/en/experience', { waitUntil: 'networkidle' })
    await expect(page.locator('h1').first()).toBeVisible()
    await expect(page.getByText(/KIABI/i).first()).toBeVisible()
    await page.getByRole('tab', { name: /About/i }).click()
    await expect(page.getByText(/University of West Brittany/i)).toBeVisible()

    await page.goto('/en/skills', { waitUntil: 'networkidle' })
    await expect(page.locator('h1').first()).toBeVisible()
    await page.getByRole('tab', { name: /Certifications/i }).click()
    await expect(page.getByText(/Associate Cloud Engineer/i)).toBeVisible()

    await page.goto('/en/contact', { waitUntil: 'networkidle' })
    await expect(page.locator('h1').first()).toBeVisible()
    await expect(page.getByRole('tab', { name: /MYSTIOS/i })).toBeVisible()
    await page.getByRole('tab', { name: /Direct Developer/i }).click()
    await expect(page.getByText(/LinkedIn/i).first()).toBeVisible()

    await page.goto('/en/blog', { waitUntil: 'networkidle' })
    await expect(page.locator('h1').first()).toBeVisible()
    await expect(page.getByText(/OpenApiGenerator/i).first()).toBeVisible()

    await page.goto('/en/services', { waitUntil: 'networkidle' })
    await expect(page.locator('h1').first()).toBeVisible()
    await expect(page.getByRole('tablist')).toBeVisible()
  })

  test('loads full-page AI assistant and replies to a starter prompt', async ({ page }) => {
    await page.goto('/en/ai')
    const starter = page.getByRole('button', { name: 'Who is Jugurtha?' })
    await expect(starter).toBeVisible()
    await starter.click()
    await expect(page.getByText('Who is Jugurtha?').first()).toBeVisible()
    await expect(page.getByText(/Jugurtha AIT OUFELLA/i).first()).toBeVisible()
  })

  test('loads game mode page', async ({ page }) => {
    await page.goto('/en/game')
    await expect(page.locator('main')).toBeVisible()
    await expect(page.locator('canvas').first()).toBeVisible()
  })
})

test.describe('Mobile layout & navigation', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('keeps company and developer homepages concise with no horizontal overflow', async ({ page }) => {
    await page.goto('/en', { waitUntil: 'networkidle' })
    const companyMetrics = await page.evaluate(() => ({
      scrollHeight: document.documentElement.scrollHeight,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth
    }))
    expect(companyMetrics.scrollWidth).toBeLessThanOrEqual(companyMetrics.clientWidth + 2)
    expect(companyMetrics.scrollHeight).toBeLessThan(5500)

    await page.goto('/en/developer', { waitUntil: 'networkidle' })
    const devMetrics = await page.evaluate(() => ({
      scrollHeight: document.documentElement.scrollHeight,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth
    }))
    expect(devMetrics.scrollWidth).toBeLessThanOrEqual(devMetrics.clientWidth + 2)
    expect(devMetrics.scrollHeight).toBeLessThan(4500)
  })

  test('navigates between dedicated pages via mobile bottom navigation', async ({ page }) => {
    await page.goto('/en', { waitUntil: 'networkidle' })
    const bottomNav = page.getByTestId('mobile-bottom-nav')
    await expect(bottomNav).toBeVisible()

    await bottomNav.getByRole('link', { name: 'Skills' }).click()
    await expect(page).toHaveURL(/\/en\/skills/)
    await expect(page.locator('h1').first()).toBeVisible()

    await bottomNav.getByRole('link', { name: 'Contact' }).click()
    await expect(page).toHaveURL(/\/en\/contact/)
    await expect(page.locator('h1').first()).toBeVisible()
  })
})
