import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { TextReveal } from '@/components/ui/TextReveal'
import { GlassCard } from '@/components/ui/GlassCard'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-10%' as const },
  transition: { duration: 0.7, ease: 'easeOut' },
} as const

export function About() {
  const { t } = useTranslation()

  const stats = [
    { value: t('about.stat1Value'), label: t('about.stat1Label') },
    { value: t('about.stat2Value'), label: t('about.stat2Label') },
    { value: t('about.stat3Value'), label: t('about.stat3Label') },
  ]

  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.p
          {...fadeUp}
          className="text-xs tracking-[0.3em] uppercase text-[#525252] mb-6"
        >
          {t('about.label')}
        </motion.p>

        <h2 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tighter leading-[0.95] text-[#f5f5f5] mb-10 max-w-4xl">
          <TextReveal>{t('about.title')}</TextReveal>
        </h2>

        <motion.p
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-[#a3a3a3] text-lg font-light leading-relaxed max-w-2xl mb-20"
        >
          {t('about.description')}
        </motion.p>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <GlassCard className="p-8" glowColor="#c8a97e">
                <p className="text-5xl md:text-6xl font-light text-[#c8a97e] tracking-tighter mb-3">
                  {stat.value}
                </p>
                <p className="text-xs tracking-[0.2em] uppercase text-[#525252]">{stat.label}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
