import { expect, test } from '@playwright/test'
import { join } from 'node:path'
import { readFileSync, readdirSync } from 'node:fs'

test('excludes candidate queues and management functions from the public production bundle', () => {
  const scripts = readdirSync('dist/assets').filter(file => file.endsWith('.js'))
  expect(scripts.length).toBeGreaterThan(0)
  const bundle = scripts.map(file => readFileSync(join('dist/assets', file), 'utf8')).join('\n')
  for (const privateContent of ['caribbean-capital-atlas.research.v1', 'candidate-nrstor-caribbean',
    'Candidate added to the review queue.', 'Approval requires a source URL', 'Filter review queue']) {
    expect(bundle).not.toContain(privateContent)
  }
})

test('keyboard users can open and close evidence without leaving the example', async ({ page }) => {
  await page.goto('/#mechanism/surge')
  const disclosure = page.locator('.simple-evidence > summary')
  await disclosure.press('Enter')
  await expect(page.locator('.simple-research')).toBeVisible()
  await disclosure.press('Enter')
  await expect(page.locator('.simple-research')).toBeHidden()
  await expect(page.locator('#example-title')).toHaveText('Build clean power in Dominica')
})

test('the skip link reaches the single main reading area', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await page.getByRole('link', { name: 'Skip to content' }).press('Enter')
  await expect(page.locator('main')).toBeFocused()
})
