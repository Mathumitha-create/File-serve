import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import type { PointerEvent } from 'react'
import { ArrowUpRight, Sparkles } from 'lucide-react'

export default function HeroIllustration() {
  const reduced = useReducedMotion()
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x,{stiffness:160,damping:20}), sy = useSpring(y,{stiffness:160,damping:20})
  const rotateY = useTransform(sx,[-1,1],[-14,14]), rotateX = useTransform(sy,[-1,1],[12,-12])
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX-rect.left)/rect.width*2-1); y.set((event.clientY-rect.top)/rect.height*2-1)
  }
  return <div className="hero-illustration" onPointerMove={move} onPointerLeave={()=>{x.set(0);y.set(0)}}>
    <span className="illustration-orbit" aria-hidden="true"/>
    <motion.div className="illustration-tilt" style={reduced?{}:{rotateX,rotateY}}>
      <div className="illustration-bob"><img src="/images/filings-to-insights.png" alt="Sculptural illustration of floating filing papers, a blue book, and a mint magnifying glass" width="1536" height="1024" decoding="async" fetchPriority="high"/></div>
    </motion.div>
    <span className="illustration-label"><Sparkles size={11}/>A clearer perspective.<ArrowUpRight size={12}/></span>
    <span className="illustration-spark spark-a" aria-hidden="true">✳</span><span className="illustration-spark spark-b" aria-hidden="true">+</span>
  </div>
}
