# Caribbean Climate & Transition Finance Atlas

Mapping the funds, institutions and financing relationships supporting the Caribbean's climate and environmental transition.

Explore the [hosted atlas on GitHub Pages](https://waterking10.github.io/caribbean-climate-finance-atlas/).

The local Atlas now has one reading experience: choose a financing example, read who supplies the money, who helps deliver it and who it supports, then optionally open **Sources and amounts**. All 24 researched arrangements remain available. The hosted site may precede these local changes.

The international capital expansion approved on 18 November 2026 brings coverage to 93 entities, 102 relationships and 24 capital pathways. Its source records distinguish institution-wide funding, case-specific finance, contingent protection, approval authority and unknown attribution. See the [publication record and remaining gaps](INTERNATIONAL_CAPITAL_PROPOSAL.md).

## Start exploring

The first example is already open. Use **Choose an example** to switch to any of the 24 arrangements. Every example uses the same single-column format. **Sources and amounts** contains the financial observations, original relationships, evidence gaps, source documents and methodology together.

There are no public network, comparison, directory, glossary or filter views. Their earlier code and the research datasets remain in the repository. Existing mechanism bookmarks open the same reader; older institution and relationship bookmarks open an associated example where one exists. Other older bookmarks fall back to the first example.

See the [current simplification and validation](SIMPLE_READER_VALIDATION.md) and the [earlier usability review](USABILITY_REVIEW.md). This is the starting version approved for merging on 16 December 2026. The existing GitHub Pages workflow publishes successful merges to `main`.

## Run locally

Use Node.js 24 and pnpm 11.25.0. On a machine with npm, use `npm install --global pnpm@11.25.0` to install pnpm if needed.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local atlas](http://127.0.0.1:5173/). The application bundles its fonts and data and runs without credentials or an external service.

The reader never adds financial observations together or converts currencies. Commitments, signed agreements, disbursements, receipts and guarantees retain their original labels and scope. A three-step explanation describes the financing structure, not a timeline of confirmed payments.

The public app does not include candidate intake or review tools. Existing Research Desk bookmarks open the reader. Research management code and all data are retained. The owner confirmed there are no saved candidates or review edits to export for this change; no dataset migration is required. If browser-local research is saved before release, export it from each original browser profile and origin using the [navigation audit and backup procedure](PUBLIC_NAVIGATION_AUDIT.md).

Historical graph eligibility is documented in [default coverage validation](DEFAULT_COVERAGE_VALIDATION.md); that graph is no longer mounted in the public interface.

## Verify and build

```sh
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

The browser suite serves the production build locally. Set `ATLAS_CHROME=1` to run against an installed Google Chrome instead of downloading Chromium. On Windows PowerShell, use `$env:ATLAS_CHROME = '1'`. Use `pnpm preview` to browse the built site manually.

## Maintain the registry

Add institutions in [institutions.json](src/data/institutions.json), vehicles in [vehicles.json](src/data/vehicles.json), and documented links in [relationships.json](src/data/relationships.json). Cite the source register and record the scope assessment in [entity-scope.json](src/data/entity-scope.json) or [relationship-scope.json](src/data/relationship-scope.json) using the same record ID. Preserve legal identities, historical dates and amount status when updating records. See the [data dictionary](DATA_DICTIONARY.md) and [validation protocol](VALIDATION_PROTOCOL.md) for field and amount rules.

## Deploy to GitHub Pages

The owner requested merging this starting version on 16 December 2026. The existing workflow validates pull requests and publishes successful pushes to `main` or `master`. The browser-local backup check is recorded in the [audit](PUBLIC_NAVIGATION_AUDIT.md).

1. Push the checkout to the GitHub repository you want to use.
2. In the repository’s **Settings → Pages**, choose **GitHub Actions** as the source.
3. Run **GitHub Pages** from the Actions tab or push to `main` or `master`. The [workflow](.github/workflows/pages.yml) validates and builds the site before uploading `dist/`.
4. Use the Pages URL displayed by GitHub. Hash navigation and relative assets work under a repository subpath.

Follow [GitHub’s Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) when setting repository deployment permissions.

## Documentation

- [Current single-reader design and validation](SIMPLE_READER_VALIDATION.md)

- [Focused explorer: pre-implementation audit, structure and mapping](FOCUSED_EXPLORER_PLAN.md)
- [Focused explorer: validation, screenshots and remaining limits](FOCUSED_EXPLORER_VALIDATION.md)

- [Filter taxonomy audit and revised structure](FILTER_TAXONOMY_AUDIT.md)
- [Relationship exploration validation and unresolved classifications](FILTER_RESTRUCTURE_VALIDATION.md)

- [Architecture](ARCHITECTURE.md)
- [Public navigation audit and browser-local backup procedure](PUBLIC_NAVIGATION_AUDIT.md)
- [Data dictionary](DATA_DICTIONARY.md)
- [Research methodology](RESEARCH_METHODOLOGY.md)
- [Dataset scope audit and research priorities](SCOPE_AUDIT.md)
- [Candidate review and published additions](CANDIDATE_REVIEW.md)
- [Capital tracing audit, taxonomy and relationship inspection](CAPITAL_TRACING.md)
- [Capital pathway case studies and evidence](CAPITAL_PATHWAY_CASES.md)
- [Data sources](DATA_SOURCES.md)
- [Validation protocol](VALIDATION_PROTOCOL.md)
- [Roadmap](ROADMAP.md)
