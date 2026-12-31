import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Check, FileText, Fingerprint, Sparkles } from 'lucide-react'
import { heroSequence, heroEntrance, heroActionSequence } from '../animations/heroMotion'
import AmbientBackdrop from './AmbientBackdrop'
import ScrollCue from './ScrollCue'
import { useFilingFan } from '../animations/useFilingFan'
import type { Story } from '../types'
import { money } from '../utils/format'
export default function Hero({ story }: { story: Story }) {
  const stage = useRef<HTMLDivElement>(null), reduced = useReducedMotion()
  const [raisedCard,setRaisedCard] = useState<string|null>(null)
  useEffect(()=>{
    const outside=(event:PointerEvent)=>{if(event.target instanceof Node&&!stage.current?.contains(event.target))setRaisedCard(null)}
    const reset=()=>setRaisedCard(null)
    const escape=(event:KeyboardEvent)=>{if(event.key==='Escape')reset()}
    const panel=stage.current?.closest('section')
    const rail=stage.current?.closest('.story-rail')
    document.addEventListener('pointerdown',outside)
    document.addEventListener('keydown',escape)
    panel?.addEventListener('scroll',reset,{passive:true})
    rail?.addEventListener('scroll',reset,{passive:true})
    return ()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape);panel?.removeEventListener('scroll',reset);rail?.removeEventListener('scroll',reset)}
  },[])
  const latest = story.financials.latest
  const supplied = story.featured_filings.slice(-5)
  const cards = supplied.length === 5 ? [supplied[0],supplied[1],supplied[4],supplied[2],supplied[3]] : supplied
  const values = story.financials.years.map(y => y.revenue_inr == null ? null : Number(y.revenue_inr))
  const maximum = Math.max(1, ...values.filter((v): v is number => v != null))
  const trend = values.map((value, i) => value == null ? '' : `${i === 0 || values[i-1] == null ? 'M' : 'L'}${2 + i / Math.max(1,values.length-1) * 156} ${43 - value/maximum*38}`).join(' ')

  useFilingFan(stage, reduced)
  return <section className="hero" id="top"><AmbientBackdrop/><div className="container hero-inner">
    <motion.div className="hero-copy" variants={heroSequence} initial={reduced?false:'hidden'} animate="visible">
      <motion.div variants={heroEntrance} className="hero-label"><span className="live-dot"/>CORPORATE RECORDS. HUMAN STORIES.</motion.div>
      <motion.h1 variants={heroEntrance}>Every company<br/><span className="headline-second">has a <span className="story-word"><span className="hero-gradient">story.</span><svg viewBox="0 0 320 18" aria-hidden="true"><motion.path d="M4 12 Q130 -2 315 9" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" initial={reduced?false:{pathLength:0}} animate={{pathLength:1}} transition={{delay:reduced?0:.85,duration:.65}}/></svg></span></span></motion.h1>
      <motion.p className="hero-description" variants={heroEntrance}>Discover it beyond the filings.<br/><span>Complex records. Clear insights. The whole company journey.</span></motion.p>
      <motion.div className="hero-actions" variants={heroActionSequence}>
        <motion.a variants={heroEntrance} href="#overview" className="button primary hero-primary">Explore company story<ArrowUpRight size={17}/></motion.a>
        <motion.a variants={heroEntrance} href="#filings" className="button text-button">View original filings<ArrowDown size={15}/></motion.a>
      </motion.div>
      <motion.div variants={heroEntrance} className="hero-cue-wrap"><ScrollCue sectionId="top" href="#overview"/></motion.div>
    </motion.div>
    <div className="document-stage" ref={stage}><div className="stage-orbit"/><span className="floating-note note-left"><FileText size={13}/>The source material<svg width="48" height="32" viewBox="0 0 48 32"><path d="M3 3Q30 2 40 25M31 20l10 7 3-12" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg></span><span className="floating-note note-right"><Sparkles size={13}/>The bigger picture</span>{cards.map((r,i) => <div key={r.record_id} className={`card-parallax parallax-${i} ${raisedCard===r.record_id?"is-raised":""}`} onPointerLeave={event=>{if(event.pointerType==='mouse')setRaisedCard(null)}}><div className="card-hover"><div className={`filing-art art-${i} ${r.record_id === latest?.source_record_id ? "latest-art" : ""}`}><button type="button" className="card-tap-target" aria-pressed={raisedCard===r.record_id} aria-label={`Highlight filing ${r.normalized?.id||r.record_id}, ${r.normalized?.form||'filing'}${r.normalized?.financial_year?`, FY ${r.normalized.financial_year}`:''}`} onClick={()=>setRaisedCard(current=>current===r.record_id?null:r.record_id)}/><div className="document-top"><span className="mini-icon"><FileText size={17}/></span><span>{r.normalized?.id}</span><ArrowUpRight size={15}/></div><p className="document-kicker">{r.record_id === latest?.source_record_id ? 'THE LATEST CHAPTER' : 'FROM THE ORIGINAL RECORDS'}</p><h3>{r.record_id === latest?.source_record_id ? 'A clearer\npicture.' : r.normalized?.form}</h3><div className="document-year">{r.normalized?.financial_year ? `FY ${r.normalized.financial_year}` : r.normalized?.filed?.slice(0,4)}</div>{r.normalized?.revenue_inr != null ? <div className="document-value"><span>Recorded revenue</span><strong>{money(r.normalized.revenue_inr)}</strong><svg className="document-chart" viewBox="0 0 160 48" aria-hidden="true"><path d={trend} fill="none" stroke="currentColor" strokeWidth="2"/></svg><small>Revenue trend · supplied years, gaps retained</small></div> : <div className="document-lines"><i/><i/><i/><div className="document-seal"><Check size={23}/></div></div>}<div className="document-bottom"><span>SUPPLIED FILING</span><span>{r.normalized?.filed?.slice(0,4)}</span></div></div></div></div>)}<motion.div className="verified-tag" initial={reduced ? false : { opacity: 0, scale: .7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.6 }}><span><Check size={12}/></span>Every insight, traceable.</motion.div></div><div className="hero-company"><div className="company-monogram">tp<span>↗</span></div><div><p>THE COMPANY IN FOCUS</p><strong>{story.company.name || 'Company name unavailable'}</strong></div><div className="company-era">{story.company.incorporation_date?.slice(0,4) || '—'}<span>—</span>{latest?.financial_year.slice(-2) ? `20${latest.financial_year.slice(-2)}` : '—'}</div><span className="fictional-pill"><Fingerprint size={13}/>Fictional dataset</span></div><p className="demo-disclosure">Independent FileSure assignment demo. {story.company.disclosure || 'The company information is drawn only from the supplied records.'}</p></div></section>
}
