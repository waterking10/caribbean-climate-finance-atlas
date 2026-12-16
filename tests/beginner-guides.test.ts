import { beforeAll, describe, expect, it } from 'vitest'
import { beginnerGuides, stageExplanation } from '../src/beginner-guides'
import { localRepository } from '../src/repository'
import { loadCapitalResearch } from '../src/capital-research'
import { createIndex } from '../src/selectors'
import { createFocusedIndex, observationsFor, searchFocused } from '../src/focused-network'
import type { FocusedIndex } from '../src/focused-network'

let index: FocusedIndex
beforeAll(async () => {
  const data = await localRepository.load()
  index = createFocusedIndex(createIndex(data), loadCapitalResearch(data))
})

describe('beginner explanations retain research provenance', () => {
  it('ties every step and displayed amount to existing sourced records', () => {
    const sources = new Set([...index.atlas.evidence.keys(), ...index.research.sources.map(source => source.id)])
    expect(new Set(beginnerGuides.map(guide => guide.id)).size).toBe(3)
    for (const guide of beginnerGuides) {
      const path = index.pathById.get(guide.id)!
      expect(path).toBeDefined()
      for (const step of guide.steps) {
        expect(step.linkIds.length).toBeGreaterThan(0)
        for (const id of step.linkIds) {
          const link = path.links.find(item => item.id === id)!
          expect(link, `${guide.id}: ${id}`).toBeDefined()
          expect(link.status).toBe('verified')
          expect(link.evidenceIds.length).toBeGreaterThan(0)
          for (const source of link.evidenceIds) expect(sources.has(source)).toBe(true)
        }
      }
      const observations = observationsFor(index, [], path)
      for (const id of guide.amountIds) {
        const amount = observations.find(item => item.id === path.id + ':' + id)!
        expect(amount, id).toBeDefined()
        expect(amount.evidenceIds.length).toBeGreaterThan(0)
        expect(amount.value).toBeGreaterThan(0)
        for (const source of amount.evidenceIds) expect(sources.has(source)).toBe(true)
      }
    }
  })
  it('identifies nested Dominica components and keeps CDF outside the CDB package', () => {
    const path = index.pathById.get('surge')!
    const parent = path.amounts.find(amount => amount.id === 'surge.amount.gpc-facility')!
    const components = path.amounts.filter(amount => amount.partOfAmountId === parent.id)
    expect(components).toHaveLength(2)
    expect(components.reduce((sum, amount) => sum + (amount.value ?? 0), 0)).toBe(parent.value)
    expect(path.amounts.find(amount => amount.id === 'surge.amount.cdf-gpc')?.partOfAmountId).toBeUndefined()
    expect(beginnerGuides.find(guide => guide.id === 'surge')!.caution).toContain('already inside')
  })
  it('does not describe signed, closed or estimated amounts as confirmed receipts', () => {
    expect(stageExplanation('Signed')).toContain('not a receipt')
    expect(stageExplanation('Closed')).toContain('not confirmed')
    expect(stageExplanation('Estimated')).toContain('not a confirmed payment')
    expect(stageExplanation('2025-03-31')).toContain('date alone does not establish payment')
    expect(stageExplanation('Received')).toContain('named recipient')
  })
  it('lets visitors find arrangements by purpose and country as well as acronyms', () => {
    expect(searchFocused(index, 'Barbados energy').some(item => item.pathwayId === 'energy-smart-ii')).toBe(true)
    expect(searchFocused(index, 'CDB').some(item => item.id === 'cdb')).toBe(true)
    expect(searchFocused(index, 'no-such-finance-record')).toEqual([])
  })
})
