import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }}>{children}</motion.div>
}
export function LetterReveal({ text, delay = 0 }: { text: string; delay?: number }) {
  const reduced = useReducedMotion()
  return <span className="letter-line"><span className="sr-only">{text}</span>{text.split(' ').map((word, w) => <span key={w} className="letter-word" aria-hidden="true">{[...word].map((letter, i) => <motion.span key={i} initial={reduced ? false : { y: '110%', rotate: 5 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 0.7, delay: delay + w * 0.11 + i * 0.028, ease: [0.22, 1, 0.36, 1] }}>{letter}</motion.span>)}{w < text.split(' ').length - 1 ? '\u00a0' : ''}</span>)}</span>
}
