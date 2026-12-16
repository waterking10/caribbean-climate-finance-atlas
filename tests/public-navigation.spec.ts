import { expect, test } from '@playwright/test'
import { readFileSync } from 'node:fs'

test('downloads a private local backup without changing the original research value', async ({ page }, testInfo) => {
  const key = 'caribbean-capital-atlas.research.v1'
  const raw = '[{"id":"local-export-fixture","notes":"Preserve exactly","unknownField":12}]'
  await page.goto('/#about')
  await expect(page.getByRole('heading', { name: 'About this research', exact: true })).toBeVisible()
  await page.evaluate(({ key, raw }) => localStorage.setItem(key, raw), { key, raw })
  const pendingDownload = page.waitForEvent('download')
  await page.addScriptTag({ content: readFileSync('tools/export-browser-research.js', 'utf8') })
  const download = await pendingDownload
  const path = testInfo.outputPath('local-research-backup.json')
  await download.saveAs(path)
  expect(download.suggestedFilename()).toMatch(/^atlas-local-research-.*\.json$/)
  expect(JSON.parse(readFileSync(path, 'utf8'))).toMatchObject({ key, raw, present: true, origin: 'http://127.0.0.1:4173' })
  expect(await page.evaluate(key => localStorage.getItem(key), key)).toBe(raw)
})

for (const hash of ['#network', '#compare', '#about', '#research', '#mechanism/missing', '#institution/%E0%A4%A']) {
  test(`older or invalid bookmark ${hash} uses the same reader`, async ({ page }) => {
    await page.goto('/' + hash)
    await expect(page.getByRole('heading', { name: 'Climate finance, explained.' })).toBeVisible()
    await expect(page.getByRole('combobox')).toHaveCount(1)
    await expect(page.locator('#example-title')).toHaveText('Lower energy bills in Barbados')
    await expect(page.getByRole('navigation')).toHaveCount(0)
    if (hash === '#about') await expect(page.getByRole('heading', { name: 'About this research' })).toBeVisible()
  })
}

test('an institution bookmark opens a documented associated example', async ({ page }) => {
  await page.goto('/#institution/cdb')
  await expect(page.locator('#example-title')).toHaveText('Build clean power in Dominica')
  await expect(page.getByRole('status')).toContainText('Older bookmarks')
  await page.getByRole('link', { name: 'Caribbean Climate Finance Atlas home' }).click()
  await expect(page.locator('#example-title')).toHaveText('Lower energy bills in Barbados')
})
