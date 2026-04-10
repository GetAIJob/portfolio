import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function Loader() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-[#050505]"
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative flex items-center justify-center">
            {/* Spinning ring */}
            <motion.div
              className="absolute"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            >
              <div
                className="rounded-full border border-transparent"
                style={{
                  width: 64,
                  height: 64,
                  borderTopColor: '#c8a97e',
                  borderRightColor: 'rgba(200,169,126,0.2)',
                }}
              />
            </motion.div>
            {/* GSL initials */}
            <motion.span
              className="text-xs tracking-[0.3em] uppercase text-[#c8a97e]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              GSL
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
