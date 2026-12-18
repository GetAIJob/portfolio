import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

function scrollTo(id: string) {
  if (id === '/') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export function Footer() {
  const { t } = useTranslation()

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="border-t border-[rgba(255,255,255,0.06)] pt-16 pb-8 px-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-4">
          <div>
            <div className="text-lg font-medium tracking-widest uppercase text-[#f5f5f5]">
              GrowthSite<span className="text-[#c8a97e]">.</span>
            </div>
            <p className="text-[#525252] text-sm mt-2 max-w-md">{t('footer.tagline')}</p>
          </div>
        </div>

        {/* Middle row — 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-[rgba(255,255,255,0.06)]">
          {/* Contact */}
          <div>
            <p className="text-xs tracking-widest uppercase text-[#525252] mb-4">Contact</p>
            <div className="flex flex-col gap-3">
              <a
                href="https://risesitelab.com/#contact"
                target="_blank"
                rel="noopener"
                className="text-sm text-[#a3a3a3] hover:text-[#c8a97e] transition-colors duration-200"
                data-cursor="pointer"
              >
                {t('contact.button')} ↗
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs tracking-widest uppercase text-[#525252] mb-4">Navigation</p>
            <div className="flex flex-col gap-3">
              {[
                { label: t('nav.home'), id: '/' },
                { label: t('nav.work'), id: 'gallery' },
                { label: t('nav.about'), id: 'about' },
                { label: t('nav.contact'), id: 'contact' },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="text-sm text-[#a3a3a3] hover:text-[#c8a97e] transition-colors duration-200 text-left"
                  data-cursor="pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <p className="text-xs tracking-widest uppercase text-[#525252] mb-4">Legal</p>
            <div className="flex flex-col gap-3">
              <a href="/privacy" className="text-sm text-[#a3a3a3] hover:text-[#c8a97e] transition-colors duration-200" data-cursor="pointer">
                {t('legal.privacy')}
              </a>
              <a href="/terms" className="text-sm text-[#a3a3a3] hover:text-[#c8a97e] transition-colors duration-200" data-cursor="pointer">
                {t('legal.terms')}
              </a>
              <a href="/refund" className="text-sm text-[#a3a3a3] hover:text-[#c8a97e] transition-colors duration-200" data-cursor="pointer">
                {t('legal.refund')}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 gap-4">
          <p className="text-xs text-[#525252]">
            {t('footer.copyright')} · Built by{' '}
            <a href="https://risesitelab.com/" rel="noopener" className="underline hover:text-[#a3a3a3] transition-colors duration-200">
              GrowthSite
            </a>
          </p>
          <button
            onClick={() => scrollTo('/')}
            className="text-xs tracking-widest uppercase text-[#525252] hover:text-[#a3a3a3] transition-colors duration-200"
            data-cursor="pointer"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </motion.footer>
  )
}
