/** Editorial entry points. IDs refer to the unchanged research, not new transactions. */
export interface BeginnerGuide {
  id: string
  title: string
  place: string
  topic: 'energy' | 'nature'
  summary: string
  lesson: string
  caution: string
  steps: { title: string; text: string; linkIds: string[] }[]
  amountIds: string[]
}
export const beginnerGuides: BeginnerGuide[] = [
  {
    id: 'energy-smart-ii', title: 'Lower energy bills in Barbados', place: 'Barbados', topic: 'energy',
    summary: 'How international financing supports energy efficiency and renewable energy through a local fund.',
    lesson: 'The lender, the donor and the fund manager do different jobs. The IDB lends; the European Union supplies grant resources; EGFL manages the local fund.',
    caution: 'The wider programme and the local fund have different accounts. The reviewed records do not show exactly how much of each international source reached the local pool or each business.',
    steps: [
      { title: 'International financing', text: 'The Inter-American Development Bank (IDB) lends to the Government of Barbados. The European Union supplies a separate grant, administered by the IDB.', linkIds: ['energy-smart-ii.idb-loan', 'energy-smart-ii.eu-contribution', 'energy-smart-ii.eu-administered-grant'] },
      { title: 'Local delivery', text: 'Government transfers capital into the Energy Smart Fund II pool. Enterprise Growth Fund Limited (EGFL) manages it; the Energy Division executes the wider programme.', linkIds: ['energy-smart-ii.barbados-fund', 'energy-smart-ii.egfl-manager', 'energy-smart-ii.division-execution'] },
      { title: 'Business energy investments', text: 'EGFL provides business loans and preparation grants. Audited accounts also record a transfer to FundAccess. These channels are distinct from confirmed payments to individual businesses.', linkIds: ['energy-smart-ii.egfl-sme-loans', 'energy-smart-ii.egfl-ta-grants', 'energy-smart-ii.fundaccess'] },
    ],
    amountIds: ['energy-smart-ii.amount.ba-l1043', 'energy-smart-ii.amount.ba-g1002', 'energy-smart-ii.amount.government-receipts'],
  },
  {
    id: 'surge', title: 'Build clean power in Dominica', place: 'Dominica · regional programme', topic: 'energy',
    summary: 'How Canadian and climate-fund resources help finance a geothermal power project.',
    lesson: 'A regional bank can bring together money from several sources. Being the lender does not mean every dollar originally came from that bank.',
    caution: 'The USD 25.4m GCF and USD 9.4m SuRGE components are already inside the USD 34.8m CDB package. The separate USD 15m CDF loan is parallel financing. Financial close does not confirm cash received by the project.',
    steps: [
      { title: 'Canadian programme support', text: 'Canada supplies investment financing and a separate technical assistance grant to the Caribbean Development Bank (CDB) under SuRGE.', linkIds: ['surge.canada-loan', 'surge.canada-grant'] },
      { title: 'A regional bank brings financing together', text: 'CDB administers SuRGE and arranges the Dominica facility. Separate Green Climate Fund (GCF) financing is documented through the IDB Sustainable Energy Facility programme.', linkIds: ['surge.admin', 'surge.arranger', 'surge.gcf-parallel'] },
      { title: 'The geothermal borrower', text: 'CDB lends to Geothermal Power Company of Dominica. The CARICOM Development Fund (CDF) provides a separate loan; its money is not Canadian SuRGE funding.', linkIds: ['surge.gpc-loan', 'surge.cdf-parallel'] },
    ],
    amountIds: ['surge.amount.gpc-facility', 'surge.amount.gpc-gcf-component', 'surge.amount.gpc-surge-component'],
  },
  {
    id: 'barbados-blue-loan', title: 'Protect the sea in Barbados', place: 'Barbados', topic: 'nature',
    summary: 'How refinancing government debt can create a commitment to conservation funding.',
    lesson: 'The loan refinances debt. Conservation funding comes from committed debt-service savings. Guarantees protect lenders against specified risks; they are not extra cash for conservation.',
    caution: 'Projected conservation savings are not confirmed receipts. The reviewed sources do not establish cumulative transfers to the conservation fund or payments to individual conservation projects.',
    steps: [
      { title: 'Investors and a local lender', text: 'Institutional investors buy notes from BB Blue Financing Company DAC, which lends the US-dollar leg to Barbados. FirstCaribbean International Bank (Barbados) lends the local-currency leg.', linkIds: ['barbados-blue-loan.us-investors', 'barbados-blue-loan.usd-loan', 'barbados-blue-loan.bbd-loan'] },
      { title: 'Lender protection', text: 'The IDB and The Nature Conservancy provide guarantees for specified debt-service obligations. These are risk-protection arrangements, not transfers to a conservation project.', linkIds: ['barbados-blue-loan.idb-cover', 'barbados-blue-loan.tnc-cover'] },
      { title: 'Savings committed to conservation', text: 'Barbados commits debt-service savings to the Barbados Environmental Sustainability Fund and a conservation endowment. The fund’s Board approves grants; intended grantees are not confirmed paid recipients.', linkIds: ['barbados-blue-loan.fund-savings', 'barbados-blue-loan.endow-savings', 'barbados-blue-loan.board-awards', 'barbados-blue-loan.grant-targets'] },
    ],
    amountIds: ['barbados-blue-loan.amount.direct-conservation', 'barbados-blue-loan.amount.endowment-funding'],
  },
]

export function stageExplanation(stage: string): string {
  const key = stage.toLowerCase().replaceAll(' ', '_')
  return ({
    target: 'An intended amount, not money secured.',
    approved: 'Financing authorised; payment is not confirmed.',
    committed: 'A financing commitment; payment is not confirmed.',
    signed: 'An agreement is signed; this is not a receipt.',
    closed: 'Financing arrangements have closed; cash received is not confirmed by this stage alone.',
    disbursed: 'A payment is reported as released. Check who received it and the reporting period.',
    received: 'The named recipient reports receiving this amount. Check the scope and reporting period.',
    estimated: 'A projection or estimate, not a confirmed payment.',
    reported: 'The source reports this amount; check its scope for what it measures.',
  } as Record<string, string>)[key] ?? 'Check the source for the financial stage; a date alone does not establish payment.'
}

export const financeGlossary = [
  ['Climate finance', 'Money supporting action on climate change, such as cleaner energy or protection from climate impacts. This Atlas also covers related nature and transition financing.'],
  ['Loan', 'Money that the borrower must repay under agreed terms. A concessional loan offers more favourable terms than comparable market financing.'],
  ['Grant', 'Funding that normally does not have to be repaid, provided its conditions are met.'],
  ['Guarantee', 'A promise to cover specified losses or obligations if agreed conditions occur. Its coverage amount is not cash paid to a project.'],
  ['Intermediary', 'An organisation between the original source of money and the recipient. It may lend, manage funds or help arrange financing. Those roles are different.'],
  ['Commitment vs payment', 'Approved, committed and signed financing can precede payment. Disbursed means money was released; received means the recipient reports taking it in. Always check the named recipient and date.'],
  ['Mitigation vs adaptation', 'Mitigation reduces climate-changing emissions, for example with renewable power. Adaptation helps people and systems cope with climate impacts, for example by improving resilience to floods.'],
  ['Debt conversion', 'An arrangement that changes existing debt alongside commitments such as conservation funding. The full loan amount should not be described as money paid to conservation.'],
] as const
