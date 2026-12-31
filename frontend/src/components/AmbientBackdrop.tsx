import { useEffect, useRef } from 'react'
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'

/** CSS animates the lights; motion values add gentle pointer/scroll depth without React frame renders. */
export default function AmbientBackdrop() {
  const root=useRef<HTMLDivElement>(null)
  const reduced=useReducedMotion()
  const visible=useInView(root,{amount:.01})
  const x=useMotionValue(0),y=useMotionValue(0),scroll=useMotionValue(0)
  const sx=useSpring(x,{stiffness:55,damping:26,mass:1.1})
  const sy=useSpring(y,{stiffness:55,damping:26,mass:1.1})
  const depth=useSpring(scroll,{stiffness:65,damping:28})
  const gridX=useTransform(sx,value=>value*-.22)
  const gridY=useTransform(sy,value=>value*-.22)
  useEffect(()=>{
    const section=root.current?.parentElement
    if(!section)return
    const media=window.matchMedia('(hover: hover) and (pointer: fine)')
    let bounds:DOMRect|null=null
    const measure=()=>{bounds=section.getBoundingClientRect()}
    const move=(event:PointerEvent)=>{
      if(reduced||!visible||!media.matches||event.pointerType==='touch')return
      if(!bounds)measure()
      if(!bounds)return
      x.set(Math.max(-1,Math.min(1,(event.clientX-bounds.left)/bounds.width*2-1))*32)
      y.set(Math.max(-1,Math.min(1,(event.clientY-bounds.top)/bounds.height*2-1))*22)
    }
    const reset=()=>{x.set(0);y.set(0)}
    const read=()=>{if(!reduced)scroll.set(-Math.min(45,section.scrollTop*.055))}
    const resize=()=>{bounds=null;read()}
    if(reduced){reset();scroll.set(0)}
    section.addEventListener('pointerenter',measure,{passive:true})
    section.addEventListener('pointermove',move,{passive:true})
    section.addEventListener('pointerleave',reset,{passive:true})
    section.addEventListener('scroll',read,{passive:true})
    window.addEventListener('resize',resize)
    read()
    return ()=>{
      section.removeEventListener('pointerenter',measure);section.removeEventListener('pointermove',move)
      section.removeEventListener('pointerleave',reset);section.removeEventListener('scroll',read)
      window.removeEventListener('resize',resize)
    }
  },[reduced,visible,x,y,scroll])
  return <div ref={root} className={`ambient-background ${visible&&!reduced?'is-active':''}`} aria-hidden="true">
    <motion.div className="ambient-grid" style={reduced?{}:{x:gridX,y:gridY}}/>
    <motion.div className="ambient-depth" style={reduced?{}:{y:depth}}>
      <motion.div className="ambient-pointer" style={reduced?{}:{x:sx,y:sy}}>
        <span className="ambient-light light-lavender"/>
        <span className="ambient-light light-purple"/>
        <span className="ambient-light light-peach"/>
      </motion.div>
    </motion.div>
    <div className="ambient-vignette"/>
  </div>
}
