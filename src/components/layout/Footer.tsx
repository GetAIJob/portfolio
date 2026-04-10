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
              GrowthSite Lab<span className="text-[#c8a97e]">.</span>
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
                href="https://wa.me/32471725086"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[#a3a3a3] hover:text-[#c8a97e] transition-colors duration-200"
                data-cursor="pointer"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-[#c8a97e]">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                +32 471 72 50 86
              </a>
              <a
                href="mailto:hello@risesitelab.com"
                className="text-sm text-[#a3a3a3] hover:text-[#c8a97e] transition-colors duration-200"
                data-cursor="pointer"
              >
                hello@risesitelab.com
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
          <p className="text-xs text-[#525252]">{t('footer.copyright')}</p>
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
