import { beginnerGuides } from './beginner-guides'
import type { CapitalPathway } from './capital-research-model'
import type { FocusedIndex } from './focused-network'
import { associatedPaths, groupConnections, pathPurpose } from './focused-network'

/** Plain-language labels for the same 24 research records; no new cases. */
export const exampleTitles: Record<string, string> = {
  'energy-smart-ii': 'Lower energy bills in Barbados',
  surge: 'Build clean power in Dominica',
  'barbados-blue-loan': 'Protect the sea in Barbados',
  'caribbean-private-sector-fp242': 'Help Caribbean businesses invest in resilience',
  'cbf-ace': 'Support a circular economy in the Caribbean',
  'barbados-cat-ddo': 'Arrange disaster-response credit for Barbados',
  craf: 'Help businesses borrow for clean energy',
  'ccrf-debt': 'Lend for Caribbean resilience investments',
  'ccrf-equity': 'Invest in Caribbean resilience businesses',
  'gbff-belize': 'Support biodiversity in Belize',
  sef: 'Finance cleaner energy in the Eastern Caribbean',
  'mpc-caribbean-fund': 'Invest in Caribbean renewable energy',
  'cbf-endowment': 'Fund conservation over the long term',
  'gcf-ppf': 'Prepare Caribbean projects for climate funding',
  'intl-ccrif-donors': 'Support Caribbean disaster insurance',
  'intl-jamaica-cat-2026': 'Transfer some of Jamaica’s hurricane risk to investors',
  'intl-enertur': 'Finance solar power in the Dominican Republic',
  'intl-bahamas-2024': 'Link debt refinancing to conservation in The Bahamas',
  'intl-cbf-eba': 'Use ecosystems to help Caribbean communities adapt',
  'intl-af-jamaica': 'Support adaptation in Jamaica',
  'intl-gcf-fp060': 'Improve water resilience in Barbados',
  'intl-crew-plus': 'Support Caribbean water and wastewater financing',
  'intl-eib-cdb-water': 'Finance Caribbean water and ocean infrastructure',
  'intl-belize-blue-2021': 'Link debt refinancing to conservation in Belize',
}

export interface ReaderStep { title: string; text: string; linkIds: string[] }
export function exampleExplanation(index: FocusedIndex, path: CapitalPathway) {
  const curated = beginnerGuides.find(guide => guide.id === path.id)
  if (curated) return curated
  const name = (id: string) => index.nodes.get(id)?.name ?? id
  const providers = [...new Set(path.origins.map(origin => origin.providerId))]
  const delivery = path.links.filter(link => link.status === 'verified' && ['MANAGES', 'ADMINISTERS', 'ARRANGES', 'IMPLEMENTS_FOR'].includes(link.type))
  const handlers = [...new Set(delivery.map(link => name(link.source)))]
  const recipientLabels = { immediate: 'Immediate recipient', downstream: 'Further recipient', intended: 'Intended recipient', contingent: 'Protected party if covered conditions occur' }
  const recipients = path.recipients.filter(recipient => path.links.some(link => link.id === recipient.linkId && link.status === 'verified'))
  const steps: ReaderStep[] = [
    { title: 'Where the financing comes from', text: providers.length
      ? providers.map(id => name(id) + ': ' + path.origins.filter(origin => origin.providerId === id).map(origin => origin.note).join(' ')).join(' ')
      : 'The original source of capital is not established in the reviewed records.', linkIds: path.origins.map(origin => origin.linkId) },
    { title: 'Who helps deliver it', text: handlers.length
      ? handlers.join('; ') + '. These organisations have documented management, administration, arrangement or implementation roles. Those roles do not, by themselves, mean they supplied the money.'
      : 'A manager or arranger is not established in the reviewed records. The detailed records below identify the other documented financing and decision-making roles.', linkIds: delivery.map(link => link.id) },
    { title: 'Who it is for', text: recipients.length
      ? [...new Set(recipients.map(recipient => recipientLabels[recipient.role] + ': ' + name(recipient.actorId)))].join('. ') + '. These roles do not confirm that every recipient has been paid.'
      : 'A final recipient is not established in the reviewed records.', linkIds: recipients.map(recipient => recipient.linkId) },
  ]
  return {
    id: path.id, title: exampleTitles[path.id] ?? path.name, summary: pathPurpose(index, path), steps,
    lesson: 'The source of money, the organisation handling it and the recipient can be different. An approval or commitment does not confirm a payment.',
    caution: 'The public records do not establish every part of this financing pathway. Amounts and remaining questions are kept with the sources below.',
  }
}

/** Older bookmarks stay useful without reopening retired viewing modes. */
export function readerPathForHash(index: FocusedIndex, hash: string): string {
  const fallback = index.research.pathways[0]?.id ?? ''
  const match = /^#(mechanism|institution|relationship)\/(.+)$/.exec(hash)
  if (!match) return fallback
  let id: string
  try { id = decodeURIComponent(match[2]) } catch { return fallback }
  if (match[1] === 'mechanism') return index.pathById.has(id) ? id : fallback
  if (match[1] === 'institution') return associatedPaths(index, id)[0]?.id ?? fallback
  const connection = groupConnections(index.edges).find(connection => connection.id === id)
  return connection?.pathwayIds[0] ?? fallback
}
