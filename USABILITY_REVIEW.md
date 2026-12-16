# First-time Atlas experience

**Historical first pass.** Superseded by the [single-reader simplification](SIMPLE_READER_VALIDATION.md), requested after the user found this version still offered too many viewing choices.

Reviewed and implemented locally on 15 December 2026. Audience: someone curious about Caribbean climate finance with no finance background. Success means understanding who supplies money, who handles it and what it supports, then finding the supporting evidence.

## Screen-based findings and changes

1. **Getting started — high friction.** The [original desktop view](design/usability/01-before-desktop.jpg) began with filters and an almost unlabelled institutional graph. There was no concrete question or obvious example. The [new introduction](design/usability/05-after-desktop.jpg) defines the subject, provides two clear entry actions and explains the three questions used to read financing structures. The complete network remains available.
2. **Understanding an example — high friction.** The [original institution selection](design/usability/02-before-institution.jpg) required knowing an acronym and interpreting technical relationship labels. Three editorial introductions now explain Energy Smart II, SuRGE/Dominica and Barbados’s Blue Loan. The [example view](design/usability/06-after-example.jpg) provides numbered explanations, source disclosures, stage explanations and explicit evidence limits. They are introductions to existing research, not three new transactions or a restriction of Atlas coverage.
3. **Finding relevant research — moderate friction.** Name-only discovery required knowledge of institutions. A searchable directory exposes all 24 arrangements by purpose, instruments and explicitly named country. Main network search also searches plain-language descriptions and arrangement coverage. Empty results offer recovery guidance. Directory entries are research examples, not a claim of open funding applications.
4. **Using a phone — high friction.** On the [original mobile start](design/usability/04-before-mobile-start.jpg), filters preceded meaning. The [new mobile start](design/usability/07-after-mobile.jpg) leads with an explanation and a single recommended action. Filters collapse under “Narrow the network”; institution lists remain available. [Explanations](design/usability/08-after-mobile-example.jpg) use one column, readable type and source disclosures. Network controls and relevant touch targets were enlarged. The right-hand summary no longer requires a nested scroll area.
5. **Interpreting financial claims — material misunderstanding risk.** A glossary and contextual help distinguish loans, grants, guarantees, management and decision authority. Amounts retain their original currency, measure, stage, scope and date. Dominica components are labelled as included in the CDB package; CDF remains parallel. Barbados’s conservation savings remain estimates, not confirmed receipts. Signed financing is not described as a payment. Currency abbreviations and “M” are explained.

## Validation

- `pnpm test`: **88 tests passed** across nine files, including four new provenance, overlap, stage and search tests. A passing suite does not establish the underlying research’s correctness.
- `pnpm build`: production build passed. Vite reports a large JavaScript chunk warning; no new runtime dependencies were added.
- Browser verification in the in-app browser at 1440 × 1000 and 390 × 844 (plus a 320px navigation/overflow check): all three introductions opened; step source disclosures exposed original URLs; financial observations matched the selected pathways; full evidence navigation worked; example-to-network navigation and return restored the 46-institution / 49-connection overview.
- Directory search for energy + Barbados returned four arrangements; filtering excluded SuRGE. Main search for Barbados + energy returned Energy Smart II and related records. Mobile filters could be opened. Keyboard Enter opened the glossary. Dark mode rendered correctly. No horizontal overflow was found in the checked mobile explanation; no browser console errors were captured.
- [Dark mobile screenshot](design/usability/09-after-dark-mobile.jpg). Screenshot files were opened and visually inspected.
- Existing mobile browser specifications were adjusted for the intentional filter disclosure. A new `beginner-journey.spec.ts` covers the entry, evidence, network, directory, empty state and mobile filtering. **The Playwright CLI suite was not run in this session**; the interactive browser checks above were performed instead.
- Source-integrity baseline: [SHA-256 hashes](design/usability/research-integrity-before.json). Every `src/data/*.json` file matches its pre-change hash. No research records, evidence URLs, default network eligibility rules or financial totals were changed.

## Limits and next validation

This is an implemented usability improvement based on screen inspection, not a measured “100×” gain. No moderated first-time-user study or full accessibility audit was performed. The full graph remains an advanced exploration tool; its dense overview still needs zoom or the text lists. The three introductory choices are editorial examples, not a representative regional sample. Existing research gaps and reporting dates remain in force; external sources were not freshly re-audited for this interface change.

The most useful next check is a short first-time-user task: explain one financing example in your own words, identify whether its headline figure is a payment, and locate its source. No deployment or publication was performed.
