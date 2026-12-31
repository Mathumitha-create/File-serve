import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
const links = [['overview','Overview'], ['journey','Company journey'], ['financials','Financials'], ['data-quality','Data quality'], ['filings','Filings']]
export default function Navigation() {
  const [open, setOpen] = useState(false), [active, setActive] = useState(''), [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => {
      const horizontal=document.documentElement.dataset.storyScroll==='horizontal'
      const rail=document.querySelector<HTMLElement>('.story-rail')
      const panel=rail?.children[Math.round(rail.scrollLeft/Math.max(1,rail.clientWidth))] as HTMLElement|undefined
      setScrolled(horizontal ? (rail?.scrollLeft||0)>16||(panel?.scrollTop||0)>16 : window.scrollY>16)
      let found = ''
      for (const [id] of links) { const el = document.getElementById(id); if (el && (horizontal ? el.getBoundingClientRect().left <= window.innerWidth*.35 : el.getBoundingClientRect().top <= 180)) found = id }
      setActive(found)
    }
    window.addEventListener('scroll', update, { passive: true }); window.addEventListener('story-horizontal-scroll',update); update()
    return () => {window.removeEventListener('scroll', update);window.removeEventListener('story-horizontal-scroll',update)}
  }, [])
  useEffect(() => {
    if (!open) return
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); document.getElementById('menu-button')?.focus() } }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])
  return <header className={`nav-shell ${scrolled ? 'scrolled' : ''}`}><nav className="nav container" aria-label="Main navigation"><a className="wordmark" href="#top" aria-label="FileSure home"><span className="brand-symbol"><span/><span/><span/></span>file<span className="brand-weight">sure</span><span className="brand-dot">.</span></a><div className="desktop-links">{links.map(([id,label]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined}>{label}</a>)}</div><a href="#summary" className="nav-cta">View company story<ArrowUpRight size={15}/></a><button id="menu-button" className="menu-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></nav>{open && <div className="mobile-links" id="mobile-menu">{links.map(([id,label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}<a href="#summary" onClick={() => setOpen(false)}>View company story ↗</a></div>}</header>
}
