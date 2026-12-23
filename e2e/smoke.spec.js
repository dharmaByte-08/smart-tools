// @ts-check
import { test, expect } from '@playwright/test'

test.describe('SmartToolsHub smoke', () => {
  test('English home loads with hero', async ({ page }) => {
    await page.goto('/en')
    await expect(page.locator('h1').first()).toBeVisible()
    await expect(page).toHaveTitle(/SmartToolsHub/)
  })

  test('Hindi homepage sets document language', async ({ page }) => {
    await page.goto('/hi')
    await expect(page.locator('html')).toHaveAttribute('lang', 'hi')
  })

  test('language switcher changes route', async ({ page }) => {
    await page.goto('/en/word-counter')
    await page.locator('select').first().selectOption('gu')
    await expect(page).toHaveURL(/\/gu\/word-counter/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'gu')
  })

  test('word counter tool shell renders', async ({ page }) => {
    await page.goto('/en/word-counter')
    await expect(page.locator('h1')).toContainText(/word/i)
    await expect(page.locator('textarea').first()).toBeVisible()
  })

  test('privacy policy has substantive content', async ({ page }) => {
    await page.goto('/en/privacy-policy')
    await expect(page.locator('h1')).toContainText(/privacy/i)
    await expect(page.getByText(/browser/i).first()).toBeVisible()
  })

  test('sitemap is served from build', async ({ request }) => {
    const response = await request.get('/sitemap.xml')
    expect(response.ok()).toBeTruthy()
    const body = await response.text()
    expect(body).toContain('<loc>')
    expect(body).toContain('/en/word-counter')
    expect(body).toContain('hreflang="gu"')
  })

  test('deep link refresh on tool route', async ({ page }) => {
    await page.goto('/en/pdf-merge')
    await expect(page.locator('h1')).toBeVisible()
    await page.reload()
    await expect(page.locator('h1')).toBeVisible()
  })
})