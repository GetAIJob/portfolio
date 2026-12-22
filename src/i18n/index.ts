import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

export const LANGS = [
  { code: 'en', name: 'English' },
  { code: 'nl', name: 'Nederlands' },
  { code: 'fr', name: 'Français' },
  { code: 'it', name: 'Italiano' },
] as const
export type Lang = (typeof LANGS)[number]['code']
export const STORAGE_KEY = 'gs-lang'

const loaders: Record<Lang, () => Promise<{ default: object }>> = {
  en: () => import('./locales/en.json'),
  nl: () => import('./locales/nl.json'),
  fr: () => import('./locales/fr.json'),
  it: () => import('./locales/it.json'),
}

/** Synchronous init: the caller supplies the English table (static on the server, dynamic import in the browser). */
export function initI18n(en: object) {
  void i18n.use(initReactI18next).init({
    lng: 'en',
    fallbackLng: 'en',
    resources: { en: { translation: en } },
    partialBundledLanguages: true,
    interpolation: { escapeValue: false },
    initAsync: false,
  })
  return i18n
}

export const loadEnglish = () => loaders.en().then((m) => m.default)

export async function setLanguage(lang: Lang, store = true) {
  if (!i18n.hasResourceBundle(lang, 'translation')) {
    i18n.addResourceBundle(lang, 'translation', (await loaders[lang]()).default)
  }
  await i18n.changeLanguage(lang)
  document.documentElement.lang = lang
  if (store) {
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* private mode: the choice just is not remembered */
    }
  }
}

export function storedLanguage(): Lang | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return LANGS.find((l) => l.code === value)?.code ?? null
  } catch {
    return null
  }
}
