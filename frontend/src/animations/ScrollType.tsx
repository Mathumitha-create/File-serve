import { motion, useReducedMotion } from 'framer-motion'

/** Reserve the full line layout while characters appear in reading order. */
export function ScrollType({ text, delay = 0 }: { text: string; delay?: number }) {
  const reduced = useReducedMotion()
  const step = Math.min(.028, 1.25 / Math.max(1, [...text].length))
  let position = 0
  return <motion.span className="scroll-type" initial={reduced ? false : 'hidden'} whileInView="visible"
    viewport={{ once: true, amount: .5, margin: '0px 0px -8% 0px' }}>
    <span className="sr-only">{text}</span>
    {text.split(/(\s+)/).map((word, index) => {
      if (/^\s+$/.test(word)) { position += word.length; return <span key={index} aria-hidden="true">{word}</span> }
      return <span className="typed-word" key={index} aria-hidden="true">{[...word].map((letter, i) => {
        const order = position++
        return <motion.span className="typed-letter" key={i}
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          transition={{ duration: .001, delay: reduced ? 0 : delay + order * step }}>{letter}</motion.span>
      })}</span>
    })}
  </motion.span>
}
