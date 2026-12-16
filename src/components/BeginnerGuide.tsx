import { useRef, useState } from 'react'
import { ArrowDown, ArrowRight, BookOpen, ExternalLink, Leaf, Waves, Zap } from 'lucide-react'
import { beginnerGuides, financeGlossary, stageExplanation } from '../beginner-guides'
import type { FocusedIndex } from '../focused-network'
import { observationsFor, pathPurpose } from '../focused-network'
import { displayName, normalize } from '../selectors'
import { profileHref } from './CompactPanels'

export function BeginnerGuide({ index, onNetwork, onPathway }: {
  index: FocusedIndex; onNetwork: () => void; onPathway: (id: string) => void
}) {
  const [selected, setSelected] = useState('')
  const [browse, setBrowse] = useState(false)
  const [query, setQuery] = useState('')
  const [country, setCountry] = useState('')
  const guideRef = useRef<HTMLElement>(null)
  const examplesRef = useRef<HTMLElement>(null)
  const guide = beginnerGuides.find(item => item.id === selected)
  const path = guide ? index.pathById.get(guide.id) : undefined
  const sources = new Map([...index.atlas.evidence, ...index.research.sources.map(source => [source.id, source] as const)])
  const countries = index.countries.filter(([id]) => index.research.pathways.some(item => item.geographies.includes(id)))
  const matches = index.research.pathways.filter(item => {
    const text = normalize([item.name, pathPurpose(index, item), ...item.geographies.map(id => index.atlas.geography.get(id) ?? id), ...item.instruments.map(displayName), ...item.themes.map(displayName)].join(' '))
    return (!country || item.geographies.includes(country)) && normalize(query).split(/\s+/).filter(Boolean).every(term => text.includes(term))
  })
  function showGuide(id: string) {
    setSelected(id)
    requestAnimationFrame(() => { guideRef.current?.scrollIntoView({ block: 'start' }); guideRef.current?.focus({ preventScroll: true }) })
  }
  function sourceLinks(ids: string[]) {
    return <ul className="learn-sources">{[...new Set(ids)].map(id => {
      const source = sources.get(id)
      return source && <li key={id}><a href={source.url} target="_blank" rel="noreferrer">{source.title} <ExternalLink size={13}/></a><small>{source.publisher} · {displayName(source.status)}{source.reference ? ' · ' + source.reference : ''}</small></li>
    })}</ul>
  }
  return <div className="learn-start">
    <header className="learn-hero">
      <div className="learn-eyebrow"><Leaf size={16}/> A beginner’s guide to the Atlas</div>
      <h1>Who pays for a<br className="learn-desktop-break"/> greener Caribbean?</h1>
      <p className="learn-lead">From cleaner power to healthier seas, follow the organisations and financing arrangements behind Caribbean climate action.</p>
      <p className="learn-definition">Climate finance is money that supports action on climate change. It can come as a loan, a grant or protection against risk. This Atlas helps you see <strong>who provides it, who handles it and what it supports.</strong></p>
      <div className="learn-actions"><button type="button" className="primary-button" onClick={() => { examplesRef.current?.scrollIntoView({ block: 'start' }); examplesRef.current?.focus({ preventScroll: true }) }}>Start with a real example <ArrowDown size={17}/></button><button type="button" className="learn-secondary" onClick={onNetwork}>Explore the full network <ArrowRight size={16}/></button></div>
      <div className="learn-scope">{index.research.pathways.length} researched financing arrangements · Selected examples, not all regional funding · <a href="#about">Scope & sources</a></div>
    </header>

    <section id="beginner-examples" className="learn-examples" ref={examplesRef} tabIndex={-1} aria-labelledby="examples-title">
      <div className="learn-section-heading"><div><p className="learn-eyebrow">Start here · no finance background needed</p><h2 id="examples-title">Choose something you care about</h2></div><p>Three ways to understand the money.<br/>Each one opens a short, sourced explanation.</p></div>
      <div className="learn-example-grid">{beginnerGuides.map(item => <button key={item.id} type="button" className="learn-example" aria-pressed={selected === item.id} onClick={() => showGuide(item.id)}>
        <div className="learn-example-top">{item.topic === 'nature' ? <Waves size={25}/> : item.id === 'surge' ? <Leaf size={25}/> : <Zap size={25}/>}<span>{item.place}</span></div><h3>{item.title}</h3><p>{item.summary}</p><span className="learn-example-action">Follow this example <ArrowRight size={18}/></span>
      </button>)}</div>
    </section>

    <section className="learn-route" aria-label="How to think about climate finance">
      <div><span>01</span><h2>Where does it come from?</h2><p>Governments, development banks, investors and other providers.</p></div><ArrowRight className="learn-route-arrow" size={20}/>
      <div><span>02</span><h2>Who helps deliver it?</h2><p>Banks and funds may lend, manage money or arrange financing.</p></div><ArrowRight className="learn-route-arrow" size={20}/>
      <div><span>03</span><h2>What does it support?</h2><p>A government programme, a business, a project or an intended group.</p></div>
      <p className="learn-route-note">A way to read the research. Real arrangements can have several providers and separate approval or risk-protection roles.</p>
    </section>


    {guide && path && <section className="learn-detail panel" ref={guideRef} tabIndex={-1} aria-labelledby="guide-title">
      <div className="learn-section-heading"><div><p className="learn-eyebrow">The example, explained · {guide.place}</p><h2 id="guide-title">{guide.title}</h2></div><button type="button" className="learn-secondary" onClick={() => { setSelected(''); examplesRef.current?.focus(); }}>Close explanation</button></div>
      <p className="learn-detail-intro">{guide.lesson}</p><p className="learn-reading-note">These steps explain the documented structure. They are not a timeline of confirmed cash payments.</p>
      <ol className="learn-steps">{guide.steps.map((step, i) => <li key={step.title}><span className="learn-step-number">{i + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p><details><summary>Evidence for this step</summary>{sourceLinks(path.links.filter(link => step.linkIds.includes(link.id)).flatMap(link => link.evidenceIds))}</details></div></li>)}</ol>
      <h3 className="learn-money-title">Read the amounts carefully</h3><p>Different currencies, stages and scopes stay separate. These figures are not a total.</p><p className="learn-reading-note">M means million. USD = US dollars · BBD = Barbados dollars · EUR = euros.</p>
      <div className="learn-amounts">{observationsFor(index, [], path).filter(amount => guide.amountIds.some(id => amount.id === path.id + ':' + id)).map(amount => <article key={amount.id}>
        <strong>{amount.currency} {new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 2 }).format(amount.value)}</strong><span className="learn-stage">{amount.measure} · {amount.stage}</span><p>{stageExplanation(amount.stage)}</p><p className="learn-amount-scope">{amount.scope}</p>{amount.limitation && <p className="learn-amount-scope">{amount.limitation}</p>}<small>Recorded date: {amount.date ?? 'Not specified'}</small><details><summary>Check the source</summary>{sourceLinks(amount.evidenceIds)}</details>
      </article>)}</div>
      <div className="learn-caution"><h3>What this does not establish</h3><p>{guide.caution}</p><p>These explanations use the Atlas’s reviewed records. See the full pathway for source dates, conflicting descriptions and unresolved questions.</p></div>
      <div className="learn-actions"><button className="primary-button" type="button" onClick={() => onPathway(path.id)}>See this example in the network <ArrowRight size={16}/></button><a className="learn-secondary" href={profileHref('mechanism', path.id)}>Read the full evidence <BookOpen size={16}/></a></div>
    </section>}

    <details className="learn-glossary panel"><summary><BookOpen size={19}/><span>Finance, without the jargon<small>Loans, grants, guarantees and the difference between a promise and a payment.</small></span></summary><dl>{financeGlossary.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl></details>

    <section className="learn-directory" aria-labelledby="directory-title"><div className="learn-section-heading"><div><p className="learn-eyebrow">Go beyond the three introductions</p><h2 id="directory-title">Browse all {index.research.pathways.length} financing arrangements</h2></div><button type="button" className="learn-secondary" aria-expanded={browse} aria-controls="arrangement-directory" onClick={() => setBrowse(!browse)}>{browse ? 'Hide directory' : 'Open the directory'} <ArrowDown size={16}/></button></div><p>Search by place, purpose or financing type. These are researched examples, not a list of funds currently accepting applications.</p>
      {browse && <div id="arrangement-directory"><div className="learn-directory-filters"><label>What are you interested in?<input type="search" placeholder="Try energy, nature or Barbados" value={query} onChange={event => setQuery(event.target.value)}/></label><label>Country explicitly named<select value={country} onChange={event => setCountry(event.target.value)}><option value="">All locations</option>{countries.map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></label><button type="button" className="learn-secondary" onClick={() => { setQuery(''); setCountry('') }} disabled={!query && !country}>Clear</button></div><p className="learn-reading-note" aria-live="polite">{matches.length} arrangements match. Country filtering uses named coverage; regional programmes may also serve other countries.</p>
        <ul className="learn-directory-list">{matches.map(item => <li key={item.id}><div><small>{item.geographies.map(id => index.atlas.geography.get(id) ?? id).join(' · ')}</small><h3>{item.name}</h3><p>{pathPurpose(index, item)}</p><span>{item.instruments.map(displayName).join(' · ')}</span></div><button className="learn-secondary" type="button" onClick={() => onPathway(item.id)} aria-label={'Explore ' + item.name}>Explore <ArrowRight size={16}/></button></li>)}</ul>{!matches.length && <p className="learn-no-results">No matching arrangements. Try a broader term or choose all locations.</p>}</div>}
    </section>
  </div>
}
