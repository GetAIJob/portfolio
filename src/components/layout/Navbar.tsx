import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Menu, X } from 'lucide-react'

const LANGUAGES = ['EN', 'NL', 'FR', 'IT']

function scrollTo(id: string) {
  if (id === '/') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export function Navbar() {
  const { t, i18n } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: t('nav.home'), id: '/' },
    { label: t('nav.work'), id: 'gallery' },
    { label: t('nav.about'), id: 'about' },
    { label: t('nav.contact'), id: 'contact' },
  ]

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-xl border-b ${
          scrolled
            ? 'bg-[rgba(5,5,5,0.95)] border-[rgba(255,255,255,0.06)] shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
            : 'bg-[rgba(5,5,5,0.8)] border-[rgba(255,255,255,0.03)]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollTo('/')}
            className="text-sm font-medium tracking-widest uppercase text-[#f5f5f5]"
            data-cursor="pointer"
          >
            GrowthSite Lab<span className="text-[#c8a97e]">.</span>
          </button>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-xs tracking-widest uppercase text-[#a3a3a3] hover:text-[#f5f5f5] transition-colors duration-200"
                data-cursor="pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language switcher */}
            <div className="flex items-center gap-1">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang}
                  onClick={() => i18n.changeLanguage(lang.toLowerCase())}
                  className={`text-xs tracking-wider px-2 py-1 rounded transition-all duration-200 ${
                    i18n.language.toUpperCase() === lang
                      ? 'text-[#c8a97e] bg-[rgba(200,169,126,0.1)]'
                      : 'text-[#525252] hover:text-[#a3a3a3]'
                  }`}
                  data-cursor="pointer"
                >
                  {lang}
                </button>
              ))}
            </div>
            {/* CTA */}
            <button
              onClick={() => scrollTo('contact')}
              className="text-xs tracking-widest uppercase px-4 py-2 border border-[rgba(255,255,255,0.06)] text-[#f5f5f5] hover:bg-[rgba(255,255,255,0.08)] transition-all duration-200 rounded-sm"
              data-cursor="pointer"
            >
              {t('nav.contact')}
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-[#f5f5f5]"
            data-cursor="pointer"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center backdrop-blur-xl bg-[rgba(5,5,5,0.95)] md:hidden"
          >
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => { scrollTo(link.id); setMenuOpen(false) }}
                  className="text-2xl tracking-widest uppercase text-[#a3a3a3] hover:text-[#f5f5f5] transition-colors"
                  data-cursor="pointer"
                >
                  {link.label}
                </button>
              ))}
              <div className="flex items-center gap-3 mt-4">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => { i18n.changeLanguage(lang.toLowerCase()); setMenuOpen(false) }}
                    className={`text-sm tracking-wider px-3 py-1.5 rounded transition-all ${
                      i18n.language.toUpperCase() === lang
                        ? 'text-[#c8a97e] bg-[rgba(200,169,126,0.1)]'
                        : 'text-[#525252] hover:text-[#a3a3a3]'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
