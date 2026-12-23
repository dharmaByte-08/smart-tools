// @ts-check
import { test, expect } from '@playwright/test'
import { TOOL_SLUGS } from './helpers/tools.js'

test.describe('Tool routes', () => {
  for (const slug of TOOL_SLUGS) {
    test(`loads /en/${slug}`, async ({ page }) => {
      await page.goto(`/en/${slug}`)
      await expect(page.locator('h1').first()).toBeVisible()
      await page.reload()
      await expect(page.locator('h1').first()).toBeVisible()
    })
  }
})