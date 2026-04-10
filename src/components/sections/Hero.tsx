import { Suspense, lazy, useRef } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { TextReveal } from '@/components/ui/TextReveal'
import { Button } from '@/components/ui/Button'
import { useMousePosition } from '@/hooks/useMousePosition'

gsap.registerPlugin(ScrollTrigger)

const Scene = lazy(() => import('@/components/three/Scene').then(m => ({ default: m.Scene })))

function scrollTo(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export function Hero() {
  const { t } = useTranslation()
  const mousePosition = useMousePosition()
  const contentRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!contentRef.current) return
    gsap.to(contentRef.current, {
      opacity: 0,
      y: -60,
      scrollTrigger: {
        trigger: contentRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })
  }, [])

  return (
    <section
      id="home"
      className="relative h-screen overflow-hidden flex items-center justify-center"
    >
      {/* 3D Scene Background */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={null}>
          <Scene mousePosition={mousePosition} />
        </Suspense>
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[rgba(5,5,5,0.3)] via-transparent to-[rgba(5,5,5,0.8)]" />

      {/* Content */}
      <div ref={contentRef} className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2.4 }}
          className="text-xs tracking-[0.3em] uppercase text-[#a3a3a3] mb-6"
        >
          {t('hero.pretitle')}
        </motion.p>

        <h1 className="text-5xl md:text-7xl lg:text-9xl font-light tracking-tighter leading-[0.9] text-[#f5f5f5] mb-6">
          <TextReveal delay={2.5}>{t('hero.title')}</TextReveal>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 2.9 }}
          className="text-[#a3a3a3] text-lg md:text-xl max-w-xl mx-auto font-light leading-relaxed mb-10"
        >
          {t('hero.subtitle')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 3.1 }}
          className="flex items-center justify-center gap-4 flex-wrap"
        >
          <Button
            variant="primary"
            onClick={() => scrollTo('gallery')}
            showArrow
            data-cursor="pointer"
          >
            {t('hero.cta')}
          </Button>
          <Button
            variant="ghost"
            onClick={() => scrollTo('about')}
            data-cursor="pointer"
          >
            {t('hero.secondaryCta')}
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-12 bg-gradient-to-b from-[#c8a97e] to-transparent"
        />
      </motion.div>
    </section>
  )
}
