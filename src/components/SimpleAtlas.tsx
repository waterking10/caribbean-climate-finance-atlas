import { useEffect, useState } from 'react'
import { ChevronDown, ExternalLink } from 'lucide-react'
import type { FocusedIndex } from '../focused-network'
import { observationsFor } from '../focused-network'
import { stageExplanation } from '../beginner-guides'
import { exampleExplanation, exampleTitles, readerPathForHash } from '../simple-reader'
import { displayName } from '../selectors'

export function SimpleAtlas({ index }: { index: FocusedIndex }) {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const changed = () => { setHash(window.location.hash) }
    window.addEventListener('hashchange', changed)
    return () => window.removeEventListener('hashchange', changed)
  }, [])
  const path = index.pathById.get(readerPathForHash(index, hash))
  if (!path) return <main id="main" className="simple-main"><h1>No financing examples are available.</h1></main>
  const example = exampleExplanation(index, path)
  const observations = observationsFor(index, [], path)
  const evidence = new Map([...index.atlas.evidence, ...index.research.sources.map(source => [source.id, source] as const)])
  const sourceIds = [...new Set([...path.links.flatMap(link => link.evidenceIds), ...path.amounts.flatMap(amount => amount.evidenceIds), ...path.gaps.flatMap(gap => gap.evidenceIds)])]
  const name = (id: string) => index.nodes.get(id)?.name ?? id
  const sourceNumber = (id: string) => sourceIds.indexOf(id) + 1
  const olderLink = /^#(institution|relationship)\//.test(hash)
  return <>
    <header className="simple-header"><a href="#network" aria-label="Caribbean Climate Finance Atlas home">Caribbean <strong>Climate Finance Atlas</strong></a></header>
    <main id="main" className="simple-main">
      <header className="simple-intro"><h1>Climate finance, explained.</h1><p>See who provides the money, who helps deliver it and what it supports in the Caribbean.</p></header>
      <div className="simple-picker"><label htmlFor="example-choice">Choose an example</label><select id="example-choice" value={path.id} onChange={event => { window.location.hash = 'mechanism/' + encodeURIComponent(event.target.value) }}>{index.research.pathways.map(item => <option key={item.id} value={item.id}>{exampleTitles[item.id] ?? item.name}</option>)}</select></div>
      {olderLink && <p className="simple-bookmark-note" role="status">Older bookmarks now open examples in the simplified Atlas.</p>}
      <article className="simple-story" key={path.id} aria-labelledby="example-title">
        <header className="simple-story-heading"><p className="simple-place">{path.geographies.map(id => index.atlas.geography.get(id) ?? id).join(' · ')}</p><h2 id="example-title">{example.title}</h2><p>{example.summary}</p></header>
        <ol className="simple-steps" aria-label="Financing explained">{example.steps.map((step, i) => <li key={step.title}><span aria-hidden="true" className="simple-number">{i + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}</ol>
        <section className="simple-takeaway" aria-label="The key point"><h3>The key point</h3><p>{example.lesson}</p></section>
        <p className="simple-limit"><strong>Keep in mind:</strong> {example.caution}</p>
        <details className="simple-evidence" open={hash === '#about' ? true : undefined}>
          <summary>Sources and amounts <ChevronDown size={19}/></summary>
          <div className="simple-research">
            <h3>Financial amounts</h3><p>Each figure measures something different. They are not added together. USD means US dollars, BBD means Barbados dollars, CAD means Canadian dollars and EUR means euros.</p>
            {observations.length ? <ul className="simple-amounts">{observations.map(amount => <li key={amount.id}><strong>{amount.currency} {new Intl.NumberFormat('en').format(amount.value)}</strong><p className="simple-record-label">{amount.measure} · {amount.stage} · {amount.date ?? 'Date not established'}</p><p>{stageExplanation(amount.stage)}</p><p>{amount.scope}</p>{amount.limitation && <p className="simple-record-note">{amount.limitation}</p>}<small>Sources: {amount.evidenceIds.map(sourceNumber).join(', ')}</small></li>)}</ul> : <p>No amount is established in the reviewed records. That does not mean there is no financing.</p>}
            <h3>What the records do not tell us</h3>{path.gaps.length ? <ul className="simple-gap-list">{path.gaps.map(gap => <li key={gap.field}><strong>{gap.field} · {displayName(gap.status)}</strong><p>{gap.description}</p><small>Sources: {gap.evidenceIds.map(sourceNumber).join(', ')}</small></li>)}</ul> : <p>No specific gap is recorded here. This does not establish that the complete financing pathway or all payments have been verified.</p>}
            <h3>Documented roles</h3><p>These records distinguish financing from management, decisions and risk protection. A relationship does not, by itself, confirm a cash payment.</p><ul className="simple-records">{path.links.map(link => <li key={link.id}><strong>{name(link.source)} → {name(link.target)}</strong><span>{displayName(link.type)} · {displayName(link.status)}</span><p>{link.description}</p>{link.limitation && <p>{link.limitation}</p>}<small>Sources: {link.evidenceIds.map(sourceNumber).join(', ')}</small></li>)}</ul>
            <h3>Source documents</h3><ol className="simple-source-list">{sourceIds.map(id => {
              const source = evidence.get(id)
              return source && <li key={id}><a href={source.url} target="_blank" rel="noreferrer">{source.title} <ExternalLink size={13}/></a><p>{source.publisher} · {displayName(source.status)}{source.publishedOn ? ' · Published ' + source.publishedOn : ''}</p><p>{source.reference}</p>{source.ambiguity && <p>{source.ambiguity}</p>}<small>Accessed {source.accessedOn}</small></li>
            })}</ol>
            <h3>About this research</h3><p>Original record: {path.name}. The Atlas contains {index.research.pathways.length} selected financing arrangements, not a complete inventory of Caribbean climate finance or a list of open funding applications.</p><p>Research draws on official agreements, audited statements, development bank records and institutional publications. Each amount retains its currency, financial measure, stage and supporting sources. A loan must be repaid; a grant normally does not. A guarantee covers specified risks rather than adding cash to a project.</p><p>Recorded pathway review: {index.research.reviewedOn}. Unresolved and conflicting evidence remains identified above. These explanations do not establish environmental results or confirm payments beyond what each record documents.</p>
          </div>
        </details>
      </article>
      <footer className="simple-footer">{index.research.pathways.length} researched examples. One way to explore them.<br/><a href="https://github.com/waterking10/caribbean-climate-finance-atlas/issues/new?template=correction-or-missing-mechanism.yml" target="_blank" rel="noreferrer">Suggest a correction</a></footer>
    </main>
  </>
}
