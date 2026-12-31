import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/** A decorative follower; the native pointer remains available at all times. */
export default function CursorHalo() {
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const smoothX = useSpring(x, { stiffness: 420, damping: 34, mass: .45 })
  const smoothY = useSpring(y, { stiffness: 420, damping: 34, mass: .45 })
  const [enabled, setEnabled] = useState(false), [visible, setVisible] = useState(false), [active, setActive] = useState(false)
  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const update = () => { setEnabled(media.matches); if (!media.matches) setVisible(false) }
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType === 'touch') return
      x.set(event.clientX); y.set(event.clientY); setVisible(true)
      const target = event.target instanceof Element ? event.target : null
      setActive(Boolean(target?.closest('a, button, summary, select, input, .card-hover')))
    }
    const hide = () => setVisible(false)
    update(); media.addEventListener('change',update)
    window.addEventListener('pointermove',move,{passive:true})
    document.documentElement.addEventListener('pointerleave',hide)
    window.addEventListener('blur',hide)
    return () => { media.removeEventListener('change',update); window.removeEventListener('pointermove',move); document.documentElement.removeEventListener('pointerleave',hide); window.removeEventListener('blur',hide) }
  },[x,y])
  if (!enabled) return null
  return <motion.div className="cursor-halo" aria-hidden="true" data-active={active}
    style={{x:smoothX,y:smoothY}} animate={{opacity:visible?1:0}} transition={{duration:.18}}>
    <span className="cursor-ring-position">
      <motion.span className="cursor-ring" animate={{scale:active?1.65:1,backgroundColor:active?'rgba(132,80,199,0.1)':'rgba(132,80,199,0.025)'}} transition={{type:'spring',stiffness:300,damping:25}}/>
    </span>
    <span className="cursor-dot"/>
  </motion.div>
}
