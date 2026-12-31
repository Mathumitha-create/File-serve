import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { money } from '../utils/format'
export default function CountUp({ value, currency = false }: { value: string | number | null | undefined; currency?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null), visible = useInView(ref, { once: true }), reduced = useReducedMotion()
  const n = value == null ? null : Number(value)
  const [display, setDisplay] = useState(n)
  useEffect(() => {
    if (!visible || reduced || n === null) { setDisplay(n); return }
    const controls = animate(0,n,{duration:1.2,ease:[.2,.7,.2,1],onUpdate:setDisplay})
    return () => controls.stop()
  }, [visible,reduced,n])
  const format = (v: number | null) => currency ? money(v) : v == null ? 'Not available' : Math.round(v).toLocaleString('en-IN')
  return <span ref={ref}><span className="sr-only">{format(n)}</span><span aria-hidden="true">{format(display)}</span></span>
}
