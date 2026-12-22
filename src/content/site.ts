export const STUDIO = 'https://risesitelab.com/'
export const CONTACT = 'https://risesitelab.com/#contact'
export const PRIVACY = 'https://risesitelab.com/privacy'
export const TERMS = 'https://risesitelab.com/terms'
export const GALLERY_3D = 'https://premium-3d.risesitelab.com/'
export const START_PRICE = '$400'
export const YEAR = 2026

/** Prices mirror data/pricingLocal.ts, data/pricingSaas.ts and SITE.audit of the studio site. */
export const tiers = [
  { id: 'basic', name: 'Basic', price: '$400' },
  { id: 'standard', name: 'Standard', price: '$500' },
  { id: 'premium', name: 'Premium', price: '$700' },
] as const
export const SAAS_RANGE = '$1,200–$4,500+'
export const AUDIT_PRICE = '$199'

/** Verbatim from src/content/proof.ts of the studio site. Never reword, never translate. */
export const QUOTE =
  'The 3D Menu is especially impressive — guests can almost “open” the menu online, which makes browsing our dishes much more engaging and appetising. Communication was clear and professional throughout the project. The result is a clean, fast and beautiful website that represents Green 73 perfectly.'
export const QUOTE_BY = 'Green 73 Team'
