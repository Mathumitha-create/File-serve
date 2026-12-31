import { ArrowUpRight, Lightbulb, TrendingUp, Waves } from 'lucide-react'
import { Reveal } from '../animations/Reveal'
import { SectionHeading, SourceLink } from './Common'
import type { Story, OpenSource } from '../types'
import { money } from '../utils/format'
export default function Insights({ story, onSource }: { story: Story; onSource: OpenSource }) {
  const icons = [TrendingUp, Waves, Lightbulb]
  return <section className="section container insights-section"><Reveal><SectionHeading index="04" eyebrow="BETWEEN THE LINES" title="A few things worth knowing." description="Evidence-led observations. No invented causes, no predictions dressed as facts."/></Reveal><div className="insights-grid">{story.insights.map((insight, i) => { const Icon = icons[i % icons.length]; return <Reveal key={insight.title} className={`insight-card insight-${i}`} delay={i*.08}><div className="insight-top"><span className="insight-icon"><Icon size={21}/></span><span className="small-label">INSIGHT 0{i+1}</span><ArrowUpRight size={19}/></div><div className="insight-value">{insight.value_inr ? money(insight.value_inr) : 'Look closer.'}</div><p className="insight-period">FY {insight.period}</p><h3>{insight.title}</h3><p>{insight.text}</p><div className="insight-sources">{insight.record_ids.map((id,j) => <SourceLink key={id} id={id} onSource={onSource} label={insight.record_ids.length > 1 ? `Filing ${j+1}` : 'Supporting filing'}/>)}</div></Reveal> })}</div></section>
}
