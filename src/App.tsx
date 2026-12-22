import { useTranslation } from 'react-i18next'
import { Header } from './components/Header'
import { SceneSlot } from './components/SceneSlot'
import { Work } from './components/Work'
import { builds } from './content/builds'
import { AUDIT_PRICE, CONTACT, PRIVACY, QUOTE, QUOTE_BY, START_PRICE, STUDIO, TERMS, tiers, YEAR } from './content/site'
import { LANGS } from './i18n'

function Hero() {
  const { t } = useTranslation()
  const stats = [
    { value: String(builds.length), label: t('hero.statBuilds') },
    { value: String(LANGS.length), label: t('hero.statLangs') },
    { value: START_PRICE, label: t('hero.statPrice') },
  ]
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div>
          <h1 id="hero-title">{t('hero.title')}</h1>
          <p className="lead">{t('hero.lead')}</p>
          <p className="actions">
            <a className="btn btn-gold" href="#gallery">
              {t('hero.work')}
            </a>
            <a className="btn btn-line" href="#services">
              {t('hero.prices')}
            </a>
          </p>
          <ul id="about" className="stats" aria-label={t('hero.statsLabel')}>
            {stats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <SceneSlot />
      </div>
    </section>
  )
}

function Quote() {
  const { t } = useTranslation()
  return (
    <section className="section quote" aria-labelledby="quote-title">
      <div className="wrap narrow">
        <h2 id="quote-title">{t('quote.title')}</h2>
        <figure>
          <blockquote lang="en">
            <p>{QUOTE}</p>
          </blockquote>
          <figcaption>
            <strong lang="en">{QUOTE_BY}</strong>
            <span>{t('quote.note')}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function Services() {
  const { t } = useTranslation()
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="wrap">
        <h2 id="services-title">{t('services.title')}</h2>
        <p className="section-intro">
          {t('services.intro')} {t('services.delivery')}
        </p>
        <ul className="tiers">
          {tiers.map((tier) => (
            <li key={tier.id} className="panel">
              <h3>{tier.name}</h3>
              <p className="price">
                <strong>{tier.price}</strong> <span>{t('services.once')}</span>
              </p>
              <p>{t(`services.${tier.id}.for`)}</p>
              <ul className="features">
                {[1, 2, 3, 4, 5].map((n) => (
                  <li key={n}>{t(`services.${tier.id}.f${n}`)}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <ul className="extras">
          <li className="panel">
            <h3>{t('services.saas')}</h3>
            <p className="price">
              <strong>{t('services.saasRange')}</strong> <span>{t('services.once')}</span>
            </p>
            <p>{t('services.saasText')}</p>
          </li>
          <li className="panel">
            <h3>{t('services.audit')}</h3>
            <p className="price">
              <strong>{AUDIT_PRICE}</strong> <span>{t('services.once')}</span>
            </p>
            <p>{t('services.auditText')}</p>
          </li>
        </ul>
        <p className="actions">
          <a className="btn btn-gold" href={CONTACT} rel="noopener">
            {t('services.cta')}
          </a>
        </p>
      </div>
    </section>
  )
}

function Faq() {
  const { t } = useTranslation()
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="wrap narrow">
        <h2 id="faq-title">{t('faq.title')}</h2>
        {[1, 2, 3, 4, 5].map((n) => (
          <div key={n} className="qa">
            <h3>{t(`faq.q${n}`)}</h3>
            <p>{t(`faq.a${n}`)}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const { t } = useTranslation()
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap narrow">
        <h2 id="contact-title">{t('contact.title')}</h2>
        <p className="section-intro">{t('contact.text')}</p>
        <p className="actions">
          <a className="btn btn-gold" href={CONTACT} rel="noopener">
            {t('contact.button')}
          </a>
        </p>
      </div>
    </section>
  )
}

function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="site-footer">
      <div className="wrap footer-cols">
        <div>
          <h2>{t('footer.work')}</h2>
          <ul>
            <li>
              <a href="#gallery">{t('work.title')}</a>
            </li>
            <li>
              <a href="#top">{t('footer.top')}</a>
            </li>
          </ul>
        </div>
        <div>
          <h2>{t('footer.services')}</h2>
          <ul>
            <li>
              <a href="#services">{t('services.title')}</a>
            </li>
            <li>
              <a href="#faq">{t('faq.title')}</a>
            </li>
          </ul>
        </div>
        <div>
          <h2>{t('footer.studio')}</h2>
          <ul>
            <li>
              <a href={STUDIO} rel="noopener">
                {t('footer.site')}
              </a>
            </li>
            <li>
              <a href={CONTACT} rel="noopener">
                {t('footer.contact')}
              </a>
            </li>
            <li>
              <a href={PRIVACY} rel="noopener">
                {t('footer.privacy')}
              </a>
            </li>
            <li>
              <a href={TERMS} rel="noopener">
                {t('footer.terms')}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="wrap credit">
        © {YEAR} GrowthSite ·{' '}
        <span>
          {t('footer.built')}{' '}
          <a href={STUDIO} rel="noopener">
            GrowthSite
          </a>
        </span>
      </p>
    </footer>
  )
}

export default function App() {
  const { t } = useTranslation()
  return (
    <>
      <a className="skip" href="#main">
        {t('skip')}
      </a>
      <span id="top" />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Work />
        <Quote />
        <Services />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
