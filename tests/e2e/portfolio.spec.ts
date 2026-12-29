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
    await expect(page.locator('h1, h2').first()).toBeVisible()
    await expect(page.getByText(/POPI|Sequoya|spikeelabs/i).first()).toBeVisible()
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
