import { lazy, Suspense, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { ArrowUpRight, ArrowUp, ShieldCheck } from 'lucide-react'
import { api } from './services/api'
import Navigation from './components/Navigation'
import CursorHalo from './components/CursorHalo'
import HorizontalStory from './components/HorizontalStory'
import Hero from './components/Hero'
import Overview from './components/Overview'
import Journey from './components/Journey'
import Insights from './components/Insights'
import DataQuality from './components/DataQuality'
import Filings from './components/Filings'
import RecordDialog from './components/RecordDialog'
import { ErrorState, Skeleton } from './components/Common'
import { Reveal } from './animations/Reveal'
import { ScrollType } from './animations/ScrollType'
const Financials = lazy(() => import('./components/Financials'))
function Footer() {
  return <footer className="container footer"><div><a href="#top" className="wordmark">filesure<span className="brand-dot">.</span></a><p>Every company has a story.</p></div><p>Independent assignment demonstration.<br/>Fictional company. Source-linked insights.</p><a className="back-top" href="#top">Back to the beginning<ArrowUp size={14}/></a></footer>
}
export default function App() {
  const [record, setRecord] = useState<string | null>(null)
  const query = useQuery({ queryKey: ['story'], queryFn: ({ signal }) => api.story(signal), retry: 1 })
  const story = query.data
  const hasStory=Boolean(story&&story.company.total_original_filings>0)
  return <>
    <a className="skip-link" href="#main">Skip to company story</a><Navigation/><CursorHalo/>
    {query.isPending ? <Skeleton/> : query.isError ? <main id="main" className="container main-error"><ErrorState message={query.error.message} retry={() => void query.refetch()}/></main>
    : story && !hasStory ? <main id="main" className="container main-error"><div className="error-state"><h1>A story waiting for its first page.</h1><p>The supplied dataset contains no filings. Add the original records and restart the backend to begin.</p><button className="button primary" onClick={() => void query.refetch()}>Check again</button></div></main>
    : story && <main id="main"><HorizontalStory>
      <Hero story={story}/>
      <Overview story={story} onSource={setRecord}/>
      <Journey story={story} onSource={setRecord}/>
      <Suspense fallback={<section className="section container" role="status">Preparing the financial view…</section>}><Financials story={story} onSource={setRecord}/></Suspense>
      <Insights story={story} onSource={setRecord}/>
      <DataQuality story={story} onSource={setRecord}/>
      <Filings story={story} onSource={setRecord}/>
      <section className="closing-section"><div className="container"><Reveal><p className="eyebrow light"><ShieldCheck size={14}/>FROM RECORDS TO UNDERSTANDING</p><h2><ScrollType text="See the company."/><br/><span><ScrollType text="Not just the filings." delay={.45}/></span></h2><a href="#filings" className="button white-button">Go back to the source<ArrowUpRight size={17}/></a></Reveal><span className="closing-art" aria-hidden="true">f.</span></div></section>
      <Footer/>
    </HorizontalStory></main>}
    {!hasStory&&<Footer/>}
    {record&&<RecordDialog id={record} onClose={()=>setRecord(null)}/>}
  </>
}
