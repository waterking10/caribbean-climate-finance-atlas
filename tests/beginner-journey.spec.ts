import { expect, test } from '@playwright/test'

for (const width of [1440, 390]) {
  test(`read, change example and inspect evidence at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto('/')
    await expect(page.getByRole('heading', { name: 'Climate finance, explained.' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Lower energy bills in Barbados' })).toBeVisible()
    await expect(page.locator('.simple-research')).toBeHidden()
    await page.getByRole('combobox', { name: 'Choose an example' }).selectOption('surge')
    await expect(page.locator('#example-title')).toHaveText('Build clean power in Dominica')
    await page.locator('.simple-evidence > summary').press('Enter')
    await expect(page.locator('.simple-research')).toBeVisible()
    await expect(page.locator('.simple-amounts')).toContainText('USD 34,800,000')
    await page.getByRole('combobox').selectOption('barbados-blue-loan')
    await expect(page.locator('.simple-research')).toBeHidden()
    await expect(page.locator('#example-title')).toHaveText('Protect the sea in Barbados')
    await page.reload()
    await expect(page.locator('#example-title')).toHaveText('Protect the sea in Barbados')
    await page.goBack()
    await expect(page.locator('#example-title')).toHaveText('Build clean power in Dominica')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    expect(errors).toEqual([])
  })
}
