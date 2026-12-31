import { ArrowUpRight, FileText, RefreshCw } from 'lucide-react'
import type { OpenSource } from '../types'
import { ScrollType } from '../animations/ScrollType'
export function SourceLink({ id, onSource, label = 'View source' }: { id: string | null; onSource: OpenSource; label?: string }) {
  if (!id) return null
  return <button className="source-link" onClick={() => onSource(id)}><FileText size={13}/>{label}<ArrowUpRight size={13}/></button>
}
export function SectionHeading({ index, eyebrow, title, description }: { index: string; eyebrow: string; title: string; description?: string }) {
  return <div className="section-heading"><div><p className="eyebrow"><span>{index}</span>{eyebrow}</p><h2><ScrollType text={title}/></h2></div>{description && <p className="section-description">{description}</p>}</div>
}
export function ErrorState({ message, retry }: { message: string; retry: () => void }) {
  return <div className="error-state" role="alert"><div className="status-icon"><FileText size={27}/></div><h2>Let’s reconnect the story.</h2><p>{message}</p><button className="button primary" onClick={retry}><RefreshCw size={16}/>Try again</button></div>
}
export function Skeleton() {
  return <main className="loading-state" aria-busy="true" aria-label="Loading company story"><p className="eyebrow">READING THE RECORDS</p><div className="skeleton skeleton-heading"/><div className="skeleton skeleton-line"/><div className="skeleton-grid">{[0,1,2].map(i => <div key={i} className="skeleton skeleton-card"/>)}</div><p>Bringing the company story together. A sleeping backend may take a moment.</p></main>
}
