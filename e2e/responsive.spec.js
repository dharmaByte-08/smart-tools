// @ts-check
import { test, expect } from '@playwright/test'

const viewports = [
  { name: 'mobile', width: 390, height: 844 },
  { name: 'tablet', width: 834, height: 1112 },
  { name: 'desktop', width: 1280, height: 800 },
]

for (const vp of viewports) {
  test(`home layout at ${vp.name}`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height })
    await page.goto('/en')
    await expect(page.locator('h1').first()).toBeVisible()
    await expect(page.locator('header')).toBeVisible()
  })
}