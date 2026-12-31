import { useEffect, useRef } from 'react'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight, FileText, X } from 'lucide-react'
import { api } from '../services/api'
import { dateLabel, humanize } from '../utils/format'
import { ErrorState } from './Common'
export default function RecordDialog({ id, onClose }: { id: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const query = useQuery({ queryKey: ['filing',id], queryFn: ({ signal }) => api.filing(id,signal) })
  useEffect(() => {
    const node = dialog.current, previous = document.activeElement as HTMLElement
    node?.showModal(); const before = document.body.style.overflow; document.body.style.overflow = 'hidden'
    return () => { node?.close(); document.body.style.overflow = before; previous?.focus() }
  }, [])
  const r = query.data
  const original = r?.original && typeof r.original === 'object' && !Array.isArray(r.original) ? Object.entries(r.original) : null
  return <dialog ref={dialog} className="record-dialog" aria-labelledby="record-title" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose() }}><div className="dialog-inner"><header className="dialog-header"><div className="dialog-document"><FileText size={20}/></div><div><p className="eyebrow">ORIGINAL RECORD · {id}</p><h2 id="record-title">{r?.normalized?.id || 'Inspect the source'}</h2></div><button className="icon-button" aria-label="Close record details" onClick={onClose}><X size={21}/></button></header>{query.isPending ? <p className="dialog-loading" role="status">Opening the original filing…</p> : query.isError ? <ErrorState message={query.error.message} retry={() => void query.refetch()}/> : r && <><div className="record-meta"><span>{r.normalized?.form || 'Invalid structure'}</span><span>Filed {dateLabel(r.normalized?.filed || null)}</span><span>Reporting FY {r.normalized?.financial_year || 'not applicable'}</span></div><p className="dialog-note">Original values are preserved. Highlighted fields have processing notes. Internal ID {id} maps to source array position {r.source_index + 1}.</p><div className="before-after-label"><span>AS SUPPLIED</span><ArrowRight size={16}/><span>PROCESSED REPRESENTATION</span></div><div className="before-after"><section><h3>Original record</h3>{original ? <dl className="original-fields">{original.map(([key,value]) => <div className={r.issues.some(i => i.field === key) ? 'affected-field' : ''} key={key}><dt>{key}</dt><dd>{JSON.stringify(value)}</dd></div>)}</dl> : <pre>{JSON.stringify(r.original,null,2)}</pre>}</section><section><h3>Normalized fields</h3><pre>{JSON.stringify(r.normalized,null,2)}</pre><p className="processed-status">Status: <strong>{r.validation_status}</strong><br/>Selected for financials: <strong>{r.financial_eligible ? 'Yes' : 'No'}</strong>{r.financial_selection && <><br/>{humanize(r.financial_selection)}</>}{r.duplicate_of && <><br/>Duplicate of {r.duplicate_of}</>}</p></section></div><div className="record-issues"><h3>{r.issues.length ? 'Processing & review notes' : 'No processing issues recorded'}</h3>{r.issues.map(issue => <div key={issue.issue_id}><h4>{humanize(issue.type)}<span className="status-pill">{issue.resolution_status === 'resolved' ? 'Handled' : 'Review'}</span></h4><p>{issue.reason}</p><p><strong>Handling:</strong> {issue.handling}</p><p><strong>Calculations:</strong> {issue.calculation_effect}</p></div>)}</div><details className="raw-json"><summary>View complete original JSON</summary><pre>{JSON.stringify(r.original,null,2)}</pre></details></>}</div></dialog>
}
