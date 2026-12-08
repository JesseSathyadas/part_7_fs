import { test, expect } from '@playwright/test'
import { resetDatabase } from './test_helper.js'

test.describe('Nonexisting routes', () => {
  test.beforeEach(async ({ request }) => resetDatabase(request))
  test('shows a page not found message', async ({ page }) => {
    await page.goto('/this/route/does/not/exist')
    await expect(page.getByText(/page not found/i)).toBeVisible()
  })
  test('keeps the navigation visible', async ({ page }) => {
    await page.goto('/some-nonexisting-path')
    await expect(page.getByRole('link', { name: 'blogs', exact: true })).toBeVisible()
  })
  test('allows navigation back to blogs', async ({ page }) => {
    await page.goto('/some-nonexisting-path')
    await page.getByRole('link', { name: 'blogs', exact: true }).click()
    await expect(page).toHaveURL('/')
    await expect(page.getByRole('heading', { name: 'blogs' })).toBeVisible()
  })
})
