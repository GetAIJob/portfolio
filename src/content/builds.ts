// Sources: portfolio-kit/gs.config.json, docs/portfolio2 day reports, day8/HUB_INPUTS.md.
// Scores: same-day Lighthouse 3-run medians (docs/portfolio2/day9/demo-lh.txt). Green 73 is never measured.
export type Category = 'nails' | 'beauty' | 'pmu' | 'tattoo' | 'restaurant'
export interface Score {
  mobile: number
  desktop: number
}
export interface Build {
  slug: string
  name: string
  url: string
  categories: Category[]
  city?: 'Eindhoven' | 'Antwerp' | 'Toulouse' | 'Naples' | 'Valencia' | 'Nice' | 'Marseille'
  siteLang: 'en' | 'fr' | 'es' | 'it' | 'multi'
  stack: 'static' | 'react' | 'reactPlain'
  real: boolean
  score?: Score
  caseUrl: string
  /** E8: /case-studies does not show these builds yet, so no link is rendered. */
  caseLive: boolean
}

export const SCORE_TOOL = 'Lighthouse'
export const SCORE_DATE = '2026-12-22'

const site = (slug: string) => `https://${slug}.risesitelab.com/`
const caseStudy = (slug: string) => `https://risesitelab.com/case-studies/${slug}`
const demo = (
  slug: string,
  name: string,
  categories: Category[],
  city: Build['city'],
  siteLang: Build['siteLang'],
  stack: Build['stack'],
  caseSlug: string,
): Build => ({ slug, name, url: site(slug), categories, city, siteLang, stack, real: false, score: scores[slug], caseUrl: caseStudy(caseSlug), caseLive: false })

/** Performance score, today, same settings for every demo. */
const scores: Record<string, Score> = {
  'lovely-nails': { mobile: 98, desktop: 100 },
  'plantin-beauty': { mobile: 97, desktop: 100 },
  'beaute-toulouse': { mobile: 98, desktop: 100 },
  'napoli-ink': { mobile: 97, desktop: 100 },
  'belleza-depilaria-valencia': { mobile: 97, desktop: 100 },
  'lea-maquillage-nice': { mobile: 97, desktop: 97 },
  'studio-confidence': { mobile: 97, desktop: 99 },
  'cabiria-tattoo-naples': { mobile: 98, desktop: 100 },
}

export const builds: Build[] = [
  { slug: 'green-73', name: 'Green 73', url: site('green-73'), categories: ['restaurant'], siteLang: 'multi', stack: 'reactPlain', real: true, caseUrl: caseStudy('restaurant-website'), caseLive: false },
  demo('lovely-nails', 'Lovely Nails', ['nails'], 'Eindhoven', 'en', 'static', 'nail-salon-website'),
  demo('plantin-beauty', 'Plantin Beauty Studio', ['beauty', 'pmu'], 'Antwerp', 'en', 'react', 'beauty-studio-website'),
  demo('beaute-toulouse', 'Ongles & Beauté', ['nails', 'beauty'], 'Toulouse', 'fr', 'react', 'nail-salon-website'),
  demo('napoli-ink', 'Napoli Ink Studio', ['tattoo'], 'Naples', 'en', 'static', 'tattoo-studio-website'),
  demo('belleza-depilaria-valencia', 'Belleza Depilaria', ['beauty'], 'Valencia', 'es', 'static', 'waxing-studio-website'),
  demo('lea-maquillage-nice', 'Léa Maquillage Permanent', ['pmu'], 'Nice', 'fr', 'static', 'permanent-makeup-website'),
  demo('studio-confidence', 'Studio Confidence', ['pmu'], 'Marseille', 'fr', 'static', 'permanent-makeup-website'),
  demo('cabiria-tattoo-naples', 'Cabiria Tattoo', ['tattoo'], 'Naples', 'it', 'static', 'tattoo-studio-website'),
]
