import { expect, test } from '@playwright/test'

for (const width of [320, 390, 1440]) {
  test(`one selector replaces filters and viewing modes at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await expect(page.getByRole('combobox')).toHaveCount(1)
    await expect(page.getByRole('searchbox')).toHaveCount(0)
    await expect(page.locator('details')).toHaveCount(1)
    await expect(page.getByRole('navigation')).toHaveCount(0)
    await expect(page.locator('canvas')).toHaveCount(0)
    await expect(page.getByRole('button', { name: /Compare|Expand|Network|directory/i })).toHaveCount(0)
    await page.getByRole('combobox').selectOption('intl-belize-blue-2021')
    await expect(page.getByRole('combobox').locator('option')).toHaveCount(24)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  })
}
