import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LANGS, setLanguage, type Lang } from '../i18n'
import { CONTACT } from '../content/site'

const LINKS = [
  { id: 'gallery', key: 'nav.work' },
  { id: 'services', key: 'nav.services' },
  { id: 'faq', key: 'nav.faq' },
] as const

function Languages() {
  const { t, i18n } = useTranslation()
  return (
    <div className="langs" role="group" aria-label={t('nav.language')}>
      {LANGS.map((l) => (
        <button key={l.code} type="button" lang={l.code} aria-pressed={i18n.language === l.code} onClick={() => void setLanguage(l.code as Lang)}>
          {l.name}
        </button>
      ))}
    </div>
  )
}

function NavLinks({ current, onNavigate }: { current: string; onNavigate?: () => void }) {
  const { t } = useTranslation()
  return (
    <ul>
      {LINKS.map((l) => (
        <li key={l.id}>
          <a href={`#${l.id}`} onClick={onNavigate} aria-current={current === l.id ? 'location' : undefined}>
            {t(l.key)}
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Id of the last section whose top has passed the upper third of the viewport. */
function useCurrentSection() {
  const [current, setCurrent] = useState('')
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter((el): el is HTMLElement => !!el)
    const update = () => {
      const line = window.innerHeight / 3
      setCurrent(sections.filter((s) => s.getBoundingClientRect().top <= line).at(-1)?.id ?? '')
    }
    const observer = new IntersectionObserver(update, { rootMargin: '0px 0px -66% 0px', threshold: [0, 1] })
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])
  return current
}

export function Header() {
  const { t } = useTranslation()
  const dialog = useRef<HTMLDialogElement>(null)
  const current = useCurrentSection()
  const close = () => dialog.current?.close()

  return (
    <header className="site-header">
      <div className="wrap bar">
        <a className="brand" href="#top" aria-label={t('nav.home')}>
          Growth<span>Site</span>
        </a>
        <nav className="nav-desktop" aria-label={t('nav.label')}>
          <NavLinks current={current} />
        </nav>
        <div className="langs-desktop">
          <Languages />
        </div>
        <a className="btn btn-gold header-cta" href={CONTACT} rel="noopener">
          {t('nav.contact')}
        </a>
        <button type="button" className="menu-btn" aria-label={t('nav.open')} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>
      <dialog ref={dialog} className="drawer" aria-label={t('nav.menu')} onClick={(e) => e.target === dialog.current && close()}>
        <div className="drawer-panel">
          <button type="button" className="drawer-close" aria-label={t('nav.close')} onClick={close}>
            <span aria-hidden="true">×</span>
          </button>
          <nav aria-label={t('nav.label')}><NavLinks current={current} onNavigate={() => dialog.current?.close()} /></nav>
          <Languages />
          <a className="btn btn-gold" href={CONTACT} rel="noopener">
            {t('nav.contact')}
          </a>
        </div>
      </dialog>
    </header>
  )
}
