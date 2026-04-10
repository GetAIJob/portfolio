import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { TextReveal } from '@/components/ui/TextReveal'
import { Button } from '@/components/ui/Button'

export function Contact() {
  const { t } = useTranslation()

  return (
    <section id="contact" className="py-40 px-6 relative overflow-hidden">
      {/* Radial gradient background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(200,169,126,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs tracking-[0.3em] uppercase text-[#525252] mb-6"
        >
          {t('contact.label')}
        </motion.p>

        <h2 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tighter leading-[0.95] text-[#f5f5f5] mb-6">
          <TextReveal>{t('contact.title')}</TextReveal>
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[#a3a3a3] text-lg font-light leading-relaxed mb-10"
        >
          {t('contact.subtitle')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col items-center gap-4"
        >
          <Button
            variant="whatsapp"
            href="https://wa.me/32471725086"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="pointer"
          >
            {t('contact.button')}
          </Button>

          <p className="text-[#525252] text-sm">+32 471 72 50 86</p>

          <a
            href="mailto:hello@risesitelab.com"
            className="text-sm text-[#525252] hover:text-[#a3a3a3] transition-colors duration-200"
            data-cursor="pointer"
          >
            hello@risesitelab.com
          </a>
        </motion.div>
      </div>
    </section>
  )
}
