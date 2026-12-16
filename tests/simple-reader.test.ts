import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { SimpleAtlas } from '../src/components/SimpleAtlas'
import { exampleExplanation, exampleTitles, readerPathForHash } from '../src/simple-reader'
import { localRepository } from '../src/repository'
import { loadCapitalResearch } from '../src/capital-research'
import { createIndex } from '../src/selectors'
import { createFocusedIndex } from '../src/focused-network'
import type { FocusedIndex } from '../src/focused-network'

let index: FocusedIndex
beforeAll(async () => {
  const data = await localRepository.load()
  index = createFocusedIndex(createIndex(data), loadCapitalResearch(data))
})
afterEach(() => vi.unstubAllGlobals())

describe('one public reading experience', () => {
  it('keeps every researched arrangement available through one selector', () => {
    vi.stubGlobal('window', { location: { hash: '#network' } })
    const html = renderToStaticMarkup(createElement(SimpleAtlas, { index }))
    expect(html.match(/<select\b/g)).toHaveLength(1)
    expect(html.match(/<option\b/g)).toHaveLength(24)
    expect(html.match(/<details\b/g)).toHaveLength(1)
    expect(html).not.toMatch(/<canvas|<nav|type="search"|Expand connections|Open the directory/)
  })
  it('gives all 24 records a complete, sourced explanation without inventing links', () => {
    for (const path of index.research.pathways) {
      expect(exampleTitles[path.id], path.id).toBeTruthy()
      const explanation = exampleExplanation(index, path)
      expect(explanation.steps).toHaveLength(3)
      for (const step of explanation.steps) {
        expect(step.text.length).toBeGreaterThan(20)
        for (const id of step.linkIds) {
          const link = path.links.find(link => link.id === id)!
          expect(link, path.id + ':' + id).toBeDefined()
          expect(link.evidenceIds.length).toBeGreaterThan(0)
        }
      }
      vi.stubGlobal('window', { location: { hash: '#mechanism/' + path.id } })
      const html = renderToStaticMarkup(createElement(SimpleAtlas, { index }))
      expect(html).toContain('id="example-title"')
      expect(html).not.toContain('Sources: 0')
      expect(html).not.toContain('undefined')
      expect(html).toContain('href="https://')
    }
  })
  it('preserves case bookmarks and maps older views back into the same reader', () => {
    for (const path of index.research.pathways) expect(readerPathForHash(index, '#mechanism/' + path.id)).toBe(path.id)
    expect(readerPathForHash(index, '#institution/cdb')).toBe('surge')
    const connection = index.connections.find(edge => edge.pathwayIds.includes('surge'))!
    expect(index.pathById.has(readerPathForHash(index, '#relationship/' + encodeURIComponent(connection.id)))).toBe(true)
    for (const hash of ['#network', '#compare', '#about', '#research', '#mechanism/missing', '#institution/%E0%A4%A']) {
      expect(readerPathForHash(index, hash)).toBe('energy-smart-ii')
    }
  })
  it('does not turn intended recipients or guarantees into confirmed receipts', () => {
    const blue = exampleExplanation(index, index.pathById.get('barbados-blue-loan')!)
    expect(blue.lesson).toContain('not extra cash')
    expect(blue.caution).toContain('not confirmed receipts')
    const surge = exampleExplanation(index, index.pathById.get('surge')!)
    expect(surge.caution).toContain('already inside')
    const generic = exampleExplanation(index, index.pathById.get('cbf-ace')!)
    expect(generic.steps[2].text).toContain('do not confirm')
  })
})
