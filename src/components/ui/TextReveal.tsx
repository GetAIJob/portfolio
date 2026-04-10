import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { cn } from '@/lib/cn'

interface TextRevealProps {
  children: string
  className?: string
  delay?: number
}

export function TextReveal({ children, className, delay = 0 }: TextRevealProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' })

  const words = children.split('\n').flatMap((line, lineIdx, lines) => {
    const lineWords = line.split(' ').map((word) => ({ word, isNewline: false }))
    if (lineIdx < lines.length - 1) {
      return [...lineWords, { word: '\n', isNewline: true }]
    }
    return lineWords
  })

  return (
    <span ref={ref} className={cn('inline', className)}>
      {words.map((item, i) => {
        if (item.isNewline) return <br key={`br-${i}`} />
        return (
          <span key={i} className="inline-block overflow-hidden" style={{ verticalAlign: 'top' }}>
            <motion.span
              className="inline-block"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{
                duration: 0.6,
                delay: delay + i * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {item.word}&nbsp;
            </motion.span>
          </span>
        )
      })}
    </span>
  )
}
