# Architecture

## Runtime

Vite builds a static React and TypeScript application. Tailwind utilities and shared CSS variables provide layout and themes. Local JSON tables under `src/data/` feed the `AtlasRepository` interface in `src/repository.ts`. The app checks data integrity before rendering and then builds indexed entity, relationship, source and classification lookups.

The public `App` now mounts only `SimpleAtlas`. `src/simple-reader.ts` builds one three-step explanation per capital-pathway record. Three manually reviewed introductions reuse their existing editorial text and link IDs; the remaining examples derive provider notes, delivery roles and recipient roles from the records. Plain-language option labels identify all 24 examples. The single native selector changes the existing mechanism hash; the browser back button and reload preserve the selection.

`SimpleAtlas` has one optional disclosure, **Sources and amounts**. It contains canonical observations from `observationsFor`, unresolved questions, every original relationship with its status, numbered original sources and a methodology note. Values are not summed or converted. The explanatory steps describe structure and responsibilities, not sequential cash transfers. Intended and contingent recipient roles remain explicit.

`src/focused-network.ts` remains an immutable adapter for actors, evidence and canonical observations. Its original institutional and graph model functions remain tested. `FocusedExplorer`, `BeginnerGuide`, `FocusedNetworkGraph`, `Compare` and `FullProfiles` remain in the repository but are no longer mounted by the public application. Cytoscape is not included in the production reader. `simple-reader.css` uses the existing colour and typography tokens in one reading column.

The legacy route parser is retained for existing consumers. Public runtime routing now resolves every bookmark into this same reader: `#mechanism/{pathway ID}` selects that record; institutional and relationship bookmarks select an associated pathway where available; unknown or retired-view bookmarks select the first record. `#about` opens the reader’s evidence disclosure. No new route or service is introduced. The header has a home link, not a navigation bar with competing views.

## Data boundaries

Institutions and vehicles share a profile shape and remain separate tables. Relationships join any two atlas entities by stable ID. For a future database, a shared entity ID table can back both subtype tables and support foreign keys for each endpoint. Join tables can hold evidence, aliases, sectors and geographies. Projects and transaction observations are modeled for later use. A transaction can reference one project and a flow shared with other observations. A relationship with a disclosed amount can point to a documented institutional financing event without needing a project entry.

The local repository joins scope assessments and supplemental evidence by stable ID before validation. The full index contains verified entities and verified relationships with both endpoints present. The legacy selectors retain their earlier inclusion rules for compatibility. The public focused selector uses only documented climate-financing relationships and retains matching connection endpoints, pruning isolated nodes when filters are active. Pathway geography is used where recorded; registry-only relationships use explicit shared mandate tags. Search is independent of the initial selection and filter result count. Evidence status validates source use. Earlier comparison and profile modules continue to use the full verified index, independently of the public reader.

## Local research flow

The capital pathway research layer is loaded and validated by `loadCapitalResearch(atlas)`. `indexCapitalPathways` associates verified registry edges with pathways by explicit edge reference or by an existing mechanism endpoint. Compact and full profiles resolve original research actors, sources and canonical amounts. Verified research-only connections can appear as explicit institutional links or in an expanded case; non-verified claims remain in full research details with their status. Research-only actors are not promoted into verified registry profiles. Mechanism administration is shown only when the original management/administration link targets that mechanism; downstream administration remains attached to its actual target. See the [capital tracing audit and taxonomy](CAPITAL_TRACING.md).

The international publication reuses three research actor IDs as registry profiles and shares Cuba's existing geography through the registry. Pathway observations support unknown reporting dates with separate access snapshots, alternatives and overlapping financial bases, and institutional or global pool funding scope. The preservation test checks earlier records against the approved publication fingerprints, projecting their original fields after promotion.

The retained research desk component records intake, checks exact normalized names and aliases for duplicates, captures source details and requires a human review decision. Records persist in browser local storage by origin. Seed candidates merge into existing queues by ID and normalized name, with locally saved records taking precedence. Approval marks a candidate as ready for dataset review. Publication is a curated change to the verified JSON tables.

`App.tsx` does not import or mount `Research.tsx` or `research.ts`; there is no public administrative route or client-side toggle. Candidate seed/review tables and browser storage access for those records are excluded from the production bundle. The code remains in the repository for a future separately secured research workspace; a hidden public link would not provide an access boundary. The public app continues loading the capital pathway research layer for read-only inspectors. See the [navigation audit](PUBLIC_NAVIGATION_AUDIT.md) for the full dependency inventory and the private export procedure. The footer links to the repository's correction/missing-mechanism issue template without including browser-local records.

A future research service can submit name or URL inputs, discover sources, extract candidate claims and financial observations, match aliases, propose duplicates, and queue each proposed change with evidence for a reviewer. Use separate candidate and canonical tables plus a review history. A remote repository can replace the local loader while retaining the `AtlasData` contract and verified graph scope.


## Design history

The first beginner pass added a guided entry above the network. The user requested fewer ways to view information, so the subsequent single-reader change supersedes that entry. See [current validation](SIMPLE_READER_VALIDATION.md) and [earlier screenshots](USABILITY_REVIEW.md). No research JSON was altered for either interface change.
