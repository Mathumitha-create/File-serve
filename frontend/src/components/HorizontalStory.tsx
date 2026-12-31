import { useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react'

const names: Record<string,string> = {
  top:'The beginning', overview:'Meet the company', summary:'The executive read',
  journey:'Company journey', financials:'Financial perspective',
  'data-quality':'Data transparency', filings:'Original filings',
}
type Landing = 'top' | 'bottom' | number

/** Read one full chapter vertically, then turn to the next chapter on the right. */
export default function HorizontalStory({children}:{children:ReactNode}) {
  const rail = useRef<HTMLDivElement>(null)
  const navigate = useRef<(index:number,landing?:Landing)=>void>(()=>{})
  const current = useRef(0)
  const [chapter,setChapter] = useState(0), [count,setCount] = useState(1)
  const [label,setLabel] = useState('The beginning'), [progress,setProgress] = useState(0)
  const [canRead,setCanRead] = useState(false)

  useLayoutEffect(()=>{
    const node=rail.current
    if(!node)return
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
    let panels:HTMLElement[]=[], frame=0, settleTimer=0, hashFrame=0
    let targetIndex:number|null=null, boundaryTime=0, wheelTotal=0, wheelDirection=0
    let lastWheel=0, lastSettledAt=0, wheelTurned=false, pendingHash=false, disposed=false
    let touch:{x:number;y:number;atTop:boolean;atBottom:boolean;index:number}|null=null
    const behavior=():ScrollBehavior=>reduced.matches?'auto':'smooth'
    const indexNow=()=>Math.max(0,Math.min(panels.length-1,Math.round(node.scrollLeft/Math.max(1,node.clientWidth))))
    const collect=()=>{
      panels=Array.from(node.children).filter((el):el is HTMLElement=>el instanceof HTMLElement&&['SECTION','FOOTER'].includes(el.tagName))
      panels.forEach(panel=>{panel.dataset.storyPanel='';panel.tabIndex=-1})
      setCount(panels.length)
    }
    const update=()=>{
      frame=0
      const index=indexNow(), panel=panels[index]
      if(!panel)return
      current.current=index
      const maxY=Math.max(0,panel.scrollHeight-panel.clientHeight)
      const reading=maxY>2?Math.min(1,panel.scrollTop/maxY):1
      setChapter(index)
      setLabel(names[panel.id]||(panel.tagName==='FOOTER'?'The end of this chapter':panel.classList.contains('closing-section')?'Beyond the filings':'Between the lines'))
      setCanRead(maxY-panel.scrollTop>3)
      setProgress((index+reading)/Math.max(1,panels.length))
      window.dispatchEvent(new Event('story-horizontal-scroll'))
    }
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)}
    const finish=()=>{
      if(targetIndex===null)return
      if(Math.abs(node.scrollLeft-(panels[targetIndex]?.offsetLeft||0))>3)return
      targetIndex=null;lastSettledAt=performance.now();node.classList.remove('is-changing');schedule()
      window.clearTimeout(settleTimer)
    }
    const go=(index:number,landing:Landing='top',animate=true)=>{
      const next=Math.max(0,Math.min(panels.length-1,index)), destination=panels[next]
      if(!destination||index!==next)return
      const maxY=Math.max(0,destination.scrollHeight-destination.clientHeight)
      destination.scrollTop=landing==='bottom'?maxY:landing==='top'?0:Math.max(0,Math.min(maxY,landing))
      boundaryTime=performance.now();wheelTotal=0
      targetIndex=next
      if(!reduced.matches&&animate)node.classList.add('is-changing')
      node.scrollTo({left:destination.offsetLeft,behavior:animate?behavior():'instant'})
      window.clearTimeout(settleTimer)
      // scrollend is the normal completion path; this also covers older browsers.
      settleTimer=window.setTimeout(()=>{
        if(disposed)return
        if(targetIndex!==null)node.scrollTo({left:panels[targetIndex]?.offsetLeft||0,behavior:'instant'})
        finish()
      },1700)
      if(reduced.matches||!animate)requestAnimationFrame(finish)
      schedule()
    }
    navigate.current=go
    const readOrTurn=(amount:number)=>{
      const panel=panels[indexNow()]
      if(!panel||targetIndex!==null||amount===0)return
      const maxY=Math.max(0,panel.scrollHeight-panel.clientHeight)
      const remaining=amount>0?maxY-panel.scrollTop:panel.scrollTop
      if(remaining>2){
        panel.scrollTop=Math.max(0,Math.min(maxY,panel.scrollTop+amount))
        wheelTotal=0
        if((amount>0&&maxY-panel.scrollTop<=2)||(amount<0&&panel.scrollTop<=2))boundaryTime=performance.now()
        schedule();return
      }
      // Show the end of the chapter before accepting a page-turn gesture.
      if(performance.now()-boundaryTime<180)return
      const direction=Math.sign(amount)
      if(direction!==wheelDirection)wheelTotal=0
      wheelDirection=direction;wheelTotal+=Math.abs(amount)
      if(wheelTotal<55)return
      const next=indexNow()+direction
      if(next<0||next>=panels.length){wheelTotal=0;return}
      wheelTurned=true
      go(next,direction>0?'top':'bottom')
    }
    const wheel=(event:WheelEvent)=>{
      if(event.ctrlKey||event.metaKey)return
      const origin=event.target instanceof Element?event.target:null
      if(origin?.closest('select,textarea,dialog'))return
      // A table/JSON viewer can retain its own horizontal scroll gesture.
      if((event.shiftKey||Math.abs(event.deltaX)>Math.abs(event.deltaY))&&origin?.closest('.table-scroll,.raw-json,pre'))return
      event.preventDefault()
      const now=performance.now(), idle=now-lastWheel>450
      lastWheel=now
      if(idle&&targetIndex===null&&(!wheelTurned||now-lastSettledAt>300)){wheelTurned=false;wheelTotal=0}
      if(targetIndex!==null||wheelTurned)return
      const multiplier=event.deltaMode===1?18:event.deltaMode===2?node.clientHeight*.8:1
      const horizontal=event.shiftKey||Math.abs(event.deltaX)>Math.abs(event.deltaY)
      const delta=(horizontal?(event.deltaX||event.deltaY):event.deltaY)*multiplier
      if(horizontal){
        wheelTotal+=Math.abs(delta)
        if(wheelTotal>=55){wheelTurned=true;go(indexNow()+Math.sign(delta))}
      }else readOrTurn(delta)
    }
    const hashTarget=(hash:string,animate=true)=>{
      let id:string
      try{id=decodeURIComponent(hash.slice(1))}catch{return false}
      const destination=document.getElementById(id)
      const panel=destination?.closest<HTMLElement>('[data-story-panel]')
      if(!destination||!panel||!node.contains(panel))return false
      const index=panels.indexOf(panel)
      const y=destination===panel?0:panel.scrollTop+destination.getBoundingClientRect().top-panel.getBoundingClientRect().top-24
      go(index,y,animate)
      destination.focus({preventScroll:true})
      return true
    }
    const click=(event:MouseEvent)=>{
      schedule()
      if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
      const origin=event.target instanceof Element?event.target:null
      const hash=origin?.closest<HTMLAnchorElement>('a[href^="#"]')?.getAttribute('href')
      if(hash&&hashTarget(hash)){event.preventDefault();history.replaceState(null,'',hash)}
    }
    const key=(event:KeyboardEvent)=>{
      if(event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey)return
      const origin=event.target instanceof Element?event.target:null
      if(origin?.closest('button,a,input,select,textarea,dialog,[contenteditable="true"]'))return
      const index=indexNow()
      if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
        event.preventDefault();go(index+(event.key==='ArrowRight'?1:-1));return
      }
      const step:Record<string,number>={ArrowDown:80,ArrowUp:-80,PageDown:node.clientHeight*.8,PageUp:-node.clientHeight*.8,' ':node.clientHeight*.8*(event.shiftKey?-1:1)}
      if(event.key in step){event.preventDefault();wheelTurned=false;readOrTurn(step[event.key]);return}
      if(event.key==='Home'||event.key==='End'){event.preventDefault();go(event.key==='Home'?0:panels.length-1)}
    }
    const touchStart=(event:TouchEvent)=>{
      touch=null
      if(event.touches.length!==1||targetIndex!==null)return
      const origin=event.target instanceof Element?event.target:null
      if(origin?.closest('input,select,textarea,button:not(.card-tap-target),dialog,.table-scroll,.raw-json,pre'))return
      const panel=panels[indexNow()], finger=event.touches[0]
      if(panel)touch={x:finger.clientX,y:finger.clientY,index:indexNow(),atTop:panel.scrollTop<=2,atBottom:panel.scrollHeight-panel.clientHeight-panel.scrollTop<=3}
    }
    const touchEnd=(event:TouchEvent)=>{
      const start=touch;touch=null
      if(!start||targetIndex!==null)return
      const finger=event.changedTouches[0]
      if(!finger)return
      const dx=start.x-finger.clientX,dy=start.y-finger.clientY
      if(Math.abs(dx)>Math.abs(dy)&&Math.abs(dx)>65){go(start.index+Math.sign(dx));return}
      // Native vertical swipes read the chapter. A new swipe at its edge turns it.
      if(start.atBottom&&dy>65)go(start.index+1)
      else if(start.atTop&&dy< -65)go(start.index-1,'bottom')
    }
    const touchCancel=()=>{touch=null}
    const align=()=>{
      if(disposed)return
      const index=targetIndex??current.current
      collect();node.scrollTo({left:panels[index]?.offsetLeft||0,behavior:'instant'});finish();schedule()
    }
    collect()
    document.documentElement.dataset.storyScroll='horizontal'
    const nav=document.querySelector('.nav-shell')
    const resize=new ResizeObserver(()=>{
      if(nav)node.parentElement?.style.setProperty('--story-nav-height',`${nav.getBoundingClientRect().height}px`)
      schedule()
    })
    resize.observe(node);if(nav)resize.observe(nav)
    const observer=new MutationObserver(()=>{
      collect();if(pendingHash)pendingHash=!hashTarget(location.hash,false);schedule()
    })
    observer.observe(node,{childList:true})
    if(location.hash)hashFrame=requestAnimationFrame(()=>{pendingHash=!hashTarget(location.hash,false)})
    node.addEventListener('scroll',schedule,true)
    node.addEventListener('scrollend',finish)
    node.addEventListener('wheel',wheel,{passive:false})
    node.addEventListener('touchstart',touchStart,{passive:true})
    node.addEventListener('touchend',touchEnd,{passive:true})
    node.addEventListener('touchcancel',touchCancel,{passive:true})
    node.addEventListener('toggle',schedule,true)
    document.addEventListener('click',click);document.addEventListener('keydown',key)
    window.addEventListener('resize',align)
    schedule()
    return ()=>{
      disposed=true;cancelAnimationFrame(frame);cancelAnimationFrame(hashFrame);window.clearTimeout(settleTimer)
      resize.disconnect();observer.disconnect();navigate.current=()=>{}
      node.removeEventListener('scroll',schedule,true);node.removeEventListener('scrollend',finish)
      node.removeEventListener('wheel',wheel);node.removeEventListener('touchstart',touchStart);node.removeEventListener('touchend',touchEnd);node.removeEventListener('touchcancel',touchCancel);node.removeEventListener('toggle',schedule,true)
      document.removeEventListener('click',click);document.removeEventListener('keydown',key);window.removeEventListener('resize',align)
      delete document.documentElement.dataset.storyScroll
    }
  },[])
  return <div className="horizontal-story"><div ref={rail} className="story-rail" tabIndex={0} role="region" aria-label="Company story. Scroll down to read each chapter; at the bottom, continue scrolling to turn right to the next chapter.">{children}</div>
    <nav className="story-hud" aria-label="Story chapter controls">
      <span className="story-hud-number">{String(chapter+1).padStart(2,'0')}<span>/{String(count).padStart(2,'0')}</span></span>
      <span className="story-hud-label">{label}</span>
      <span className="story-hud-hint">{canRead?'Read down':chapter<count-1?'Next page':'Story complete'}{canRead?<ArrowDown size={12}/>:<ArrowRight size={12}/>}</span>
      <div className="story-hud-buttons"><button aria-label="Previous chapter" disabled={chapter===0} onClick={()=>navigate.current(current.current-1)}><ArrowLeft size={14}/></button><button aria-label="Next chapter" disabled={chapter===count-1} onClick={()=>navigate.current(current.current+1)}><ArrowRight size={14}/></button></div>
      <span className="story-hud-progress" style={{transform:`scaleX(${progress})`}}/>
    </nav>
  </div>
}
