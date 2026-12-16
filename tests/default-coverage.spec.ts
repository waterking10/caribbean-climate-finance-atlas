import { expect, test } from '@playwright/test'
import { readFileSync } from 'node:fs'
import type { CapitalResearch } from '../src/capital-research-model'

const research = JSON.parse(readFileSync(new URL('../src/data/capital-pathways.json', import.meta.url), 'utf8')) as CapitalResearch

// Coverage now means all research records are reachable in the one reader.
// Graph model coverage is still tested independently in focused-network.test.ts.
test('every arrangement has an explanation, original amounts, roles and sources', async ({ page }) => {
  await page.goto('/')
  const chooser = page.getByRole('combobox', { name: 'Choose an example', exact: true })
  await expect(chooser.locator('option')).toHaveCount(research.pathways.length)
  for (const path of research.pathways) {
    await chooser.selectOption(path.id)
    await expect(page.locator('.simple-steps > li')).toHaveCount(3)
    await page.locator('.simple-evidence > summary').click()
    const notes = page.locator('.simple-research')
    await expect(notes).toContainText(path.name)
    await expect(page.locator('.simple-records > li')).toHaveCount(path.links.length)
    await expect(page.locator('.simple-amounts > li')).toHaveCount(path.amounts.length)
    expect(await page.locator('.simple-source-list a').count()).toBeGreaterThan(0)
    await expect(notes).not.toContainText('Sources: 0')
    await expect(notes).not.toContainText('undefined')
  }
})
