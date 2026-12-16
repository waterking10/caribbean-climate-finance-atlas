import { useEffect, useMemo, useState } from 'react'
import { loadCapitalResearch } from './capital-research'
import { SimpleAtlas } from './components/SimpleAtlas'
import { atlasName } from './model'
import type { AtlasData } from './model'
import { localRepository } from './repository'
import { createIndex } from './selectors'
import { createFocusedIndex } from './focused-network'

export type AtlasRoute = { kind: 'network' | 'compare' | 'about' } | { kind: 'institution' | 'mechanism' | 'relationship'; id: string }
export function readAtlasRoute(hash: string): AtlasRoute {
  const profile = /^#(institution|mechanism|relationship)\/(.+)$/.exec(hash)
  if (profile) {
    try { return { kind: profile[1] as 'institution' | 'mechanism' | 'relationship', id: decodeURIComponent(profile[2]) } } catch { return { kind: 'network' } }
  }
  return { kind: hash === '#compare' ? 'compare' : hash === '#about' ? 'about' : 'network' }
}

function Atlas({ data }: { data: AtlasData }) {
  const focused = useMemo(() => createFocusedIndex(createIndex(data), loadCapitalResearch(data)), [data])
  useEffect(() => {
    try { document.documentElement.dataset.theme = localStorage.getItem('caribbean-capital-atlas.theme') === 'dark' ? 'dark' : 'light' }
    catch { document.documentElement.dataset.theme = 'light' }
  }, [])
  return <>
    <a href="#main" className="skip-link" onClick={event => {
      event.preventDefault()
      const main = document.getElementById('main')
      main?.setAttribute('tabindex', '-1'); main?.focus()
    }}>Skip to content</a>
    <SimpleAtlas index={focused}/>
  </>
}
export function App() {
  const [result,setResult]=useState<{data?:AtlasData;error?:string}>({})
  const [attempt,setAttempt]=useState(0)
  useEffect(()=>{
    let active=true
    localRepository.load().then(data=>{if(active)setResult({data})}).catch((error:unknown)=>{if(active)setResult({error:error instanceof Error?error.message:String(error)})})
    return ()=>{active=false}
  },[attempt])
  if(result.data)return <Atlas data={result.data}/>
  return <main className="startup"><h1>{atlasName}</h1>{result.error?<><p role="alert">{result.error}</p><button className="primary-button" type="button" onClick={()=>{setResult({});setAttempt(attempt+1)}}>Try again</button></>:<p role="status">Loading the climate finance research…</p>}</main>
}
