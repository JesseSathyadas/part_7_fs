import { test, expect } from '@playwright/test'
import { resetDatabase, createUser, apiLogin, createBlogViaApi, login } from './test_helper.js'

test.describe('Comments', () => {
  let blog
  test.beforeEach(async ({ request, page }) => {
    await resetDatabase(request)
    await createUser(request, { username: 'commenter', name: 'Casey Commenter', password: 'salainen' })
    const { token } = await apiLogin(request, { username: 'commenter', password: 'salainen' })
    blog = await createBlogViaApi(request, token, { title: 'A blog worth commenting on', author: 'Casey Commenter', url: 'https://example.com/comment-me' })
    await page.goto('/')
    await login(page, { username: 'commenter', password: 'salainen' })
    await page.getByRole('link', { name: blog.title }).click()
  })
  test('adds and displays a comment immediately', async ({ page }) => {
    const comment = `a thoughtful comment ${Date.now()}`
    await page.getByRole('textbox', { name: /comment/i }).fill(comment)
    await page.getByRole('button', { name: /add comment/i }).click()
    await expect(page.getByText(comment)).toBeVisible()
  })
  test('persists comments after reload', async ({ page }) => {
    const comment = `a persistent comment ${Date.now()}`
    await page.getByRole('textbox', { name: /comment/i }).fill(comment)
    await page.getByRole('button', { name: /add comment/i }).click()
    await page.reload()
    await expect(page.getByText(comment)).toBeVisible()
  })
  test('supports multiple comments', async ({ page }) => {
    const first = `first comment ${Date.now()}`
    const second = `second comment ${Date.now()}`
    for (const comment of [first, second]) {
      await page.getByRole('textbox', { name: /comment/i }).fill(comment)
      await page.getByRole('button', { name: /add comment/i }).click()
    }
    await expect(page.getByText(first)).toBeVisible()
    await expect(page.getByText(second)).toBeVisible()
  })
})
