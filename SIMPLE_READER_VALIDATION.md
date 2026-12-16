# One way to read the Atlas

15 December 2026. Supersedes the earlier beginner-entry design following the user’s feedback that it still offered too many ways to view information.

## What changed

The public application now has one reading column, one example selector and one optional **Sources and amounts** disclosure. An example is open immediately. Selecting another changes the content in place, using the existing mechanism bookmark. All 24 arrangements remain selectable.

Network exploration, comparison, the separate directory, glossary, search fields, filter controls and profile navigation are no longer mounted in the public app. Their earlier source code and the research tables remain in the repository. The new interface removes viewing choices rather than adding another beginner mode.

Each example explains its financing structure in three numbered steps, followed by one key point and a limitation. The optional disclosure contains amounts, research gaps, original relationships with their evidence status, numbered source documents and a methodology note. It does not offer another visualization or navigation mode.

Three introductions retain the existing reviewed editorial explanations. The other 21 derive their explanations from recorded capital-origin notes, verified delivery links and verified recipient roles. Unknown, intended and contingent roles are not converted into confirmed payments. Original notes can still be technical; this simplification is not a new research verification exercise.

## Visual review

- [Before: competing entry points](design/usability/10-before-simplification.jpg).
- [After: complete desktop reader](design/usability/11-simple-desktop.jpg).
- [After: mobile entry](design/usability/12-simple-mobile.jpg).
- [After: mobile evidence disclosure](design/usability/13-simple-evidence-mobile.jpg).

Screenshots were saved and opened for visual inspection. The single column avoids the former sidebars, nested scroll areas and graph controls.

## Checks performed

- `pnpm test`: **92 tests passed** across ten files. Four new tests check one selector/one disclosure, coverage and provenance across all 24 examples, older bookmarks, and protection against treating guarantees or commitments as cash receipts.
- `pnpm build`: **passed**, including TypeScript checks of application and browser test specifications. The production app no longer bundles Cytoscape or emits the earlier large-chunk warning.
- `git diff --check`: **passed**.
- All **15 research JSON files are byte-identical** to the [pre-change SHA-256 baseline](design/usability/research-integrity-before.json). No financial observation, source URL, pathway or source classification was edited.
- Interactive in-app browser verification: selected every one of the 24 options and confirmed the matching title and three-step explanation; the evidence disclosure reset to closed when the example changed.
- Verified keyboard selection, keyboard opening of evidence, browser back, reload, the CDB institution bookmark, the home link and the older About bookmark. The About bookmark opens the same reader with its evidence disclosure expanded.
- Checked desktop at 1440 × 1000, phone at 390 × 844 and narrow phone at 320 × 844. The checked mobile story and expanded evidence view had no horizontal overflow. No browser console errors were captured.
- Original transaction distinctions remain: Energy Smart programme financing versus local receipts; Dominica package components versus its parent, parallel CDF financing and project cost; Blue Loan guarantee coverage versus estimated conservation savings.

The browser specifications were rewritten around the replacement public experience, retaining transaction distinctions, source navigation, legacy bookmarks, private-data exclusion and local backup coverage. The old graph model still has automated unit coverage. **The Playwright CLI suite was not executed in this session**; the interactive in-app browser checks above were performed instead.

## Practical limits

No measured “1000×” usability improvement or first-time-user study is claimed. This is a substantial reduction in interface choices. All 24 arrangements remain accessible, but stand-alone institution profiles and the graph are no longer public viewing modes; the underlying 93-entity research registry is preserved in the repository. Older institution or relationship bookmarks resolve to an associated example where available, otherwise the first example, with an explanatory notice. The evidence disclosure can be long because it preserves the original material rather than discarding financial qualifications.

Passing software checks does not prove the underlying financial research correct. Existing source dates, conflicts, attribution limits and incomplete downstream reporting remain in force. Nothing was pushed, published or deployed.


## GitHub merge preparation — 16 December 2026

The owner requested merging this version as a starting point. Only the Atlas reader changes, retained supporting components, tests, documentation and usability screenshots are included. Separate local prototypes, temporary output and the untracked prototype test are excluded. The earlier 92-test local result included ten tests from that separate prototype; the mergeable project has 82 tracked unit tests. A staged-only export is used to verify the project without relying on those untracked files. The existing pull-request workflow also runs the browser suite before merging. A successful merge to `main` triggers the existing GitHub Pages workflow.
