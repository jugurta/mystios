import { test, expect } from '@playwright/test'

test.describe('Floating AI Assistant', () => {
  test('is visible on homepage and hidden on /en/ai', async ({ page }) => {
    await page.goto('/en')
    await expect(page.locator('[aria-label="Open AI assistant"]')).toBeVisible()

    await page.goto('/en/ai')
    await expect(page.locator('[aria-label="Open AI assistant"]')).toBeHidden()
  })

  test('opens dialog and replies to a starter prompt', async ({ page }) => {
    await page.goto('/en')
    await page.locator('[aria-label="Open AI assistant"]').click()

    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()

    const starter = dialog.getByRole('button', { name: 'Who is Jugurtha?' })
    await expect(starter).toBeVisible()
    await starter.click()

    await expect(dialog.getByText('Who is Jugurtha?').first()).toBeVisible()
    await expect(dialog.getByText(/Jugurtha AIT OUFELLA/i).first()).toBeVisible()
  })

  test('hides at the edge (shy mode) and closes dialog', async ({ page }) => {
    await page.goto('/en')
    await page.locator('[aria-label="Open AI assistant"]').click()

    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()

    await dialog.locator('[aria-label="Hide at the edge"]').click()
    await expect(dialog).toBeHidden()
    await expect(page.locator('.floating-guide')).toHaveClass(/shy/)
  })

  test('goes to sleep in header and wakes back up', async ({ page }) => {
    await page.goto('/en')
    await page.locator('[aria-label="Open AI assistant"]').click()

    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()

    await dialog.locator('[aria-label="Go to sleep"]').click()
    await expect(page.locator('.floating-guide')).toBeHidden()

    const wakeBtn = page.locator('[aria-label="Wake up the AI assistant"]')
    await expect(wakeBtn).toBeVisible()
    await wakeBtn.click()

    await expect(wakeBtn).toBeHidden()
    await expect(page.locator('.floating-guide')).toBeVisible()
  })

  test('closes dialog when pressing Escape', async ({ page }) => {
    await page.goto('/en')
    await page.locator('[aria-label="Open AI assistant"]').click()

    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()

    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
  })
})
