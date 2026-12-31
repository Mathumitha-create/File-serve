import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowDownRight, ChevronDown, FileText, Flag, Users, Landmark, CircleDot } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { Reveal } from '../animations/Reveal'
import { SourceLink, SectionHeading } from './Common'
import type { OpenSource, Story } from '../types'
import { dateLabel } from '../utils/format'
export default function Journey({ story, onSource }: { story: Story; onSource: OpenSource }) {
  const root = useRef<HTMLDivElement>(null), reduced = useReducedMotion()
  const [active, setActive] = useState(story.timeline[0]?.year || ''), [expanded, setExpanded] = useState<string[]>(story.timeline.map(y => y.year))
  useLayoutEffect(() => {
    const track=root.current
    const panel=track?.closest('section')
    if(!track||!panel)return
    const bar=track.querySelector<HTMLElement>('.timeline-progress')
    const update=()=>{
      const bounds=panel.getBoundingClientRect()
      if(bounds.right<=0||bounds.left>=window.innerWidth)return
      const focus=bounds.top+panel.clientHeight*.45
      const years=Array.from(track.querySelectorAll<HTMLElement>('.timeline-year'))
      const focused=years.filter(year=>year.getBoundingClientRect().top<=focus).at(-1)||years[0]
      if(focused)setActive(focused.dataset.year||'')
      const progress=Math.max(0,Math.min(1,(focus-track.getBoundingClientRect().top)/track.scrollHeight))
      if(bar)bar.style.transform=`scaleY(${reduced?1:progress})`
    }
    panel.addEventListener('scroll',update,{passive:true})
    window.addEventListener('story-horizontal-scroll',update)
    window.addEventListener('resize',update)
    update()
    return ()=>{panel.removeEventListener('scroll',update);window.removeEventListener('story-horizontal-scroll',update);window.removeEventListener('resize',update)}
  }, [reduced])
  const Icon = (form: string) => form === 'Incorporation' ? Flag : form.includes('Director') ? Users : form.includes('Loan') ? Landmark : form.includes('Share') ? CircleDot : FileText
  return <section className="section container journey-section" id="journey"><Reveal><SectionHeading index="02" eyebrow="FOLLOW THE PAPER TRAIL" title="Small filings. Defining moments." description="A journey through recorded events, organized by filing date. Reporting periods stay clearly separate."/></Reveal><div className="journey-layout" ref={root}><aside className="journey-sticky"><span className="small-label">THE YEAR IN FOCUS</span><div className="sticky-year">{active}</div><p>Every milestone has a source.<br/>Explore a chapter to see it.</p><ArrowDownRight size={36}/><div className="year-jump">{story.timeline.map(y => <a key={y.year} href={`#year-${y.year}`} className={active === y.year ? 'active' : ''} onClick={() => { setActive(y.year); setExpanded(v => v.includes(y.year) ? v : [...v,y.year]) }}>{y.year}</a>)}</div></aside><div className="timeline-track"><div className="timeline-line"><div className="timeline-progress"/></div>{story.timeline.map(y => <div className={`timeline-year ${active === y.year ? 'current' : ''}`} id={`year-${y.year}`} data-year={y.year} key={y.year}><span className="timeline-dot"/><button className="year-heading" aria-expanded={expanded.includes(y.year)} aria-controls={`events-${y.year}`} onClick={() => setExpanded(v => v.includes(y.year) ? v.filter(a => a !== y.year) : [...v,y.year])}><h3>{y.year}</h3><span>{y.events.length} {y.events.length === 1 ? 'recorded event' : 'recorded events'}<ChevronDown size={16} className={expanded.includes(y.year) ? 'rotate' : ''}/></span></button>{expanded.includes(y.year) && <div className="year-events" id={`events-${y.year}`}>{y.events.map(e => { const EventIcon = Icon(e.form); return <Reveal className="timeline-event" key={e.record_id}><div className={`event-icon ${e.form === 'Incorporation' ? 'mint' : ''}`}><EventIcon size={18}/></div><div className="event-copy"><div className="event-meta"><span>{dateLabel(e.filed)}</span><span>{e.filing_id}</span></div><h4>{e.form}</h4><p>{e.description}</p><div className="event-footer">{e.financial_year && <span className="pill">REPORTING FY {e.financial_year}</span>}{e.financial_selection === 'superseded' && <span className="status-pill warning">Superseded</span>}<SourceLink id={e.record_id} onSource={onSource} label="Inspect filing"/></div></div></Reveal> })}</div>}</div>)}</div></div></section>
}
