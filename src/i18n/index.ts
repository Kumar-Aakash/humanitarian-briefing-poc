import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import enContent from '../locales/en/content.json'
import enUi from '../locales/en/ui.json'
import frContent from '../locales/fr/content.json'
import frUi from '../locales/fr/ui.json'

export const LANGUAGES = ['en', 'fr'] as const
export type Language = (typeof LANGUAGES)[number]

const STORAGE_KEY = 'evidence-desk.language'

function storedLanguage(): Language {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY)
    if (v && (LANGUAGES as readonly string[]).includes(v)) return v as Language
  } catch {
    // Storage unavailable (private mode, blocked cookies): fall back to English.
  }
  return 'en'
}

function applyDocumentLanguage(lng: string) {
  document.documentElement.lang = lng
  document.title = i18n.t('meta.documentTitle')
}

void i18n.use(initReactI18next).init({
  resources: {
    en: { ui: enUi, content: enContent },
    fr: { ui: frUi, content: frContent },
  },
  lng: storedLanguage(),
  fallbackLng: 'en',
  supportedLngs: LANGUAGES,
  ns: ['ui', 'content'],
  defaultNS: 'ui',
  interpolation: { escapeValue: false },
  returnNull: false,
  initAsync: false,
})

applyDocumentLanguage(i18n.language)

i18n.on('languageChanged', (lng) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, lng)
  } catch {
    // Ignore: the choice still applies for this visit.
  }
  applyDocumentLanguage(lng)
})

export function currentLanguage(): Language {
  return (i18n.resolvedLanguage ?? i18n.language) === 'fr' ? 'fr' : 'en'
}

export default i18n
