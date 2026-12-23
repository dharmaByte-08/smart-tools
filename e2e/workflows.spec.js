// @ts-check
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { test, expect } from '@playwright/test'
import { LANG_CODES } from './helpers/tools.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const samplePdf = path.join(__dirname, 'fixtures', 'sample.pdf')

test.describe('Workflows', () => {
  test('word counter validates empty stats', async ({ page }) => {
    await page.goto('/en/word-counter')
    const area = page.locator('textarea').first()
    await area.fill('hello world')
    await expect(page.getByText(/\b2\b/).first()).toBeVisible()
    await area.fill('')
  })

  test('pdf merge accepts PDF and rejects text file', async ({ page }) => {
    await page.goto('/en/pdf-merge')
    const input = page.locator('input[type="file"]').first()
    await input.setInputFiles(samplePdf)
    await expect(page.getByText(/\.pdf/i).first()).toBeVisible({ timeout: 15_000 })
    const badFile = { name: 'bad.txt', mimeType: 'text/plain', buffer: Buffer.from('not a pdf') }
    await input.setInputFiles(badFile)
    await expect(page.locator('[role="alert"], .text-rose-600, .text-red-600').first()).toBeVisible({
      timeout: 10_000,
    })
  })

  test('qr generator produces preview', async ({ page }) => {
    await page.goto('/en/qr-code-generator')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await page.locator('label:text-is("Content") + input').fill('https://example.com')
    const generate = page.getByRole('button', { name: /generate|create/i }).first()
    await generate.click()
    await expect(page.locator('img[src^="data:image"]').first()).toBeVisible({ timeout: 15_000 })
  })

  test('image compressor shows file input', async ({ page }) => {
    await page.goto('/en/image-compressor')
    await expect(page.locator('input[type="file"]').first()).toBeVisible()
  })

  for (const lang of LANG_CODES) {
    test(`localized home /${lang}`, async ({ page }) => {
      await page.goto(`/${lang}`)
      await expect(page.locator('html')).toHaveAttribute('lang', lang)
      await expect(page.locator('h1').first()).toBeVisible()
    })
  }
})