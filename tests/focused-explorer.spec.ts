import { expect, test } from '@playwright/test'

// The public graph has been replaced by one reading experience.
// These retain the transaction distinctions covered by the earlier graph journeys.
test('Energy Smart keeps the programme loan, EU grant and local receipts separate', async ({ page }) => {
  await page.goto('/')
  const story = page.getByRole('article')
  await expect(story).toContainText('The IDB lends; the European Union supplies grant resources; EGFL manages the local fund.')
  await expect(story).toContainText('different accounts')
  await page.locator('.simple-evidence > summary').click()
  const amounts = page.locator('.simple-amounts')
  await expect(amounts).toContainText('USD 30,000,000')
  await expect(amounts).toContainText('EUR 13,260,000')
  await expect(amounts).toContainText('BBD 4,630,000')
  await expect(amounts).toContainText('this is not a receipt')
  await expect(page.getByRole('link', { name: /Loan Contract 4865/ })).toHaveAttribute('href', /^https:/)
})

test('Dominica distinguishes package components, parallel finance and project cost', async ({ page }) => {
  await page.goto('/#mechanism/surge')
  await expect(page.getByRole('article')).toContainText('already inside the USD 34.8m CDB package')
  await expect(page.getByRole('article')).toContainText('separate USD 15m CDF loan')
  await page.locator('.simple-evidence > summary').click()
  const amounts = page.locator('.simple-amounts')
  await expect(amounts).toContainText('USD 34,800,000')
  await expect(amounts).toContainText('Included in another reported amount')
  await expect(amounts).toContainText('Project cost')
  await expect(amounts).toContainText('cash received is not confirmed')
})

test('Blue Loan guarantees and estimated savings are not presented as cash receipts', async ({ page }) => {
  await page.goto('/#mechanism/barbados-blue-loan')
  await expect(page.getByRole('article')).toContainText('not extra cash for conservation')
  await expect(page.getByRole('article')).toContainText('not confirmed receipts')
  await page.locator('.simple-evidence > summary').click()
  await expect(page.locator('.simple-amounts')).toContainText('Guarantee coverage')
  await expect(page.locator('.simple-amounts')).toContainText('not a confirmed payment')
  await expect(page.locator('.simple-records')).toContainText('Board authority to approve grants')
})
