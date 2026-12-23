import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { builds, SCORE_DATE, SCORE_TOOL, type Build, type Category } from '../content/builds'
import { GALLERY_3D } from '../content/site'

const FILTERS: ('all' | Category)[] = ['all', 'nails', 'beauty', 'pmu', 'tattoo', 'saas']

const srcSet = (slug: string, ext: string) => `/images/work/${slug}-400-v1.${ext} 400w, /images/work/${slug}-800-v1.${ext} 800w`
const SIZES = '(max-width: 700px) calc(100vw - 40px), (max-width: 1040px) 46vw, 380px'

function Card({ build, hidden }: { build: Build; hidden: boolean }) {
  const { t } = useTranslation()
  return (
    <li className="card" hidden={hidden} data-slug={build.slug}>
      <picture>
        <source type="image/avif" srcSet={srcSet(build.slug, 'avif')} sizes={SIZES} />
        <img
          src={`/images/work/${build.slug}-400-v1.webp`}
          srcSet={srcSet(build.slug, 'webp')}
          sizes={SIZES}
          width={800}
          height={500}
          loading="lazy"
          decoding="async"
          alt={t('work.shot', { name: build.name })}
        />
      </picture>
      <div className="card-body">
        <p className="tag">{t('work.concept')}</p>
        <h3>{build.name}</h3>
        {build.city && <p className="card-city">{t(`city.${build.city}`)}</p>}
        <p>{t(`desc.${build.slug}`)}</p>
        <dl className="meta">
          <div>
            <dt>{t('work.siteLang')}</dt>
            <dd>{t(`langs.${build.siteLang}`)}</dd>
          </div>
          <div>
            <dt>{t('work.stack')}</dt>
            <dd>{t(`stacks.${build.stack}`)}</dd>
          </div>
        </dl>
        {build.score && (
          <p className="score">{t('work.speed', { tool: SCORE_TOOL, date: SCORE_DATE, mobile: build.score.mobile, desktop: build.score.desktop })}</p>
        )}
        <a className="card-link" href={build.url} target="_blank" rel="noopener">
          {t('work.open')}
          <span className="sr-only">
            : {build.name} ({t('work.newTab')})
          </span>
          <span aria-hidden="true"> ↗</span>
        </a>
        {build.caseLive && build.caseUrl && (
          <a className="case-link" href={build.caseUrl} rel="noopener">
            {t('work.caseStudy', { name: build.name })}
          </a>
        )}
      </div>
    </li>
  )
}

export function Work() {
  const { t } = useTranslation()
  const [filter, setFilter] = useState<'all' | Category>('all')
  return (
    <section id="gallery" className="section" aria-labelledby="work-title">
      <div className="wrap">
        <h2 id="work-title">{t('work.title')}</h2>
        <p className="section-intro">{t('work.intro')}</p>
        <div className="filters" role="group" aria-label={t('work.filterLabel')}>
          {FILTERS.map((f) => (
            <button key={f} type="button" data-filter={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {t(`filters.${f}`)}
            </button>
          ))}
        </div>
        <ul className="cards">
          {builds.map((b) => (
            <Card key={b.slug} build={b} hidden={filter !== 'all' && !b.categories.includes(filter)} />
          ))}
        </ul>
        <p className="gallery-link">
          <a href={GALLERY_3D} rel="noopener">
            {t('work.gallery')} <span aria-hidden="true">→</span>
          </a>
        </p>
      </div>
    </section>
  )
}
