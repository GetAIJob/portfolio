import { motion } from 'framer-motion'
import { useScrollProgress } from '@/hooks/useScrollProgress'

export function ScrollProgress() {
  const progress = useScrollProgress()

  return (
    <motion.div
      className="fixed top-0 left-0 h-[2px] bg-[#c8a97e] z-50 origin-left pointer-events-none"
      style={{ scaleX: progress, width: '100%' }}
    />
  )
}
