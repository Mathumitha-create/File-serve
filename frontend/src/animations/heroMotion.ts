import type { Variants } from 'framer-motion'

export const heroSequence: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: .06, staggerChildren: .12 } },
}
export const heroEntrance: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: .7, ease: [.22, 1, .36, 1] } },
}
export const heroActionSequence: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: .1 } },
}
