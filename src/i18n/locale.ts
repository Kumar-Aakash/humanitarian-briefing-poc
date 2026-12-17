import i18n, { currentLanguage } from './index'

/**
 * Locale-aware formatting and access to translated scenario content.
 * Everything here reads the active language at call time; the app re-renders
 * from the root when the language changes, so callers always get fresh values.
 */

const INTL_LOCALE = { en: 'en-GB', fr: 'fr-FR' } as const

export function intlLocale(): string {
  return INTL_LOCALE[currentLanguage()]
}

const cache = new Map<string, Intl.DateTimeFormat | Intl.NumberFormat>()
function dtf(key: string, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const id = `${intlLocale()}|dt|${key}`
  let f = cache.get(id) as Intl.DateTimeFormat | undefined
  if (!f) {
    f = new Intl.DateTimeFormat(intlLocale(), { timeZone: 'UTC', ...options })
    cache.set(id, f)
  }
  return f
}

export function formatNumber(n: number): string {
  const id = `${intlLocale()}|num`
  let f = cache.get(id) as Intl.NumberFormat | undefined
  if (!f) {
    f = new Intl.NumberFormat(intlLocale(), { maximumFractionDigits: 1 })
    cache.set(id, f)
  }
  return f.format(n)
}

/** "15 Dec 2026" / "15 déc. 2026" */
export function formatDay(ms: number): string {
  return dtf('day', { day: 'numeric', month: 'short', year: 'numeric' }).format(ms)
}

/** "15 December 2026" / "15 décembre 2026" */
export function formatLongDay(ms: number): string {
  return dtf('long', { day: 'numeric', month: 'long', year: 'numeric' }).format(ms)
}

/** "13 Dec" / "13 déc." */
export function formatDayMonth(ms: number): string {
  return dtf('dm', { day: 'numeric', month: 'short' }).format(ms)
}

/** "07:58" (24-hour in both locales) */
export function formatClock(ms: number): string {
  return dtf('time', { hour: '2-digit', minute: '2-digit', hour12: false }).format(ms)
}

export const isoToMs = (iso: string) => Date.parse(`${iso}T00:00:00Z`)

/* ── Figures ───────────────────────────────────────────────────────────── */

/** Matches an integer written with or without thousands separators (English or French style). */
const GROUPED = /^\d{1,3}(?:[,\s  ]\d{3})+$|^\d+$/

/** The plain number behind a figure such as "850,000" or "850 000", or null when it is not a plain number. */
export function figureNumber(value: string): number | null {
  const v = value.trim()
  if (!GROUPED.test(v)) return null
  return Number(v.replace(/[^\d]/g, ''))
}

/** Reformat every English-style grouped number inside a string for the active locale. */
export function localizeNumbers(s: string): string {
  if (currentLanguage() === 'en') return s
  return s.replace(/\b\d{1,3}(?:,\d{3})+\b/g, (m) => formatNumber(Number(m.replace(/,/g, ''))))
}

/** Display form of a figure value: numbers follow the locale, words come from the content file. */
export function displayFigure(value: string, contentKey?: string): string {
  const n = figureNumber(value)
  if (n !== null) return formatNumber(n)
  if (contentKey) return ct(contentKey, value)
  return value
}

/** Two figure values are the same if they are the same number, or the same text. */
export function sameFigure(a: string, b: string): boolean {
  const na = figureNumber(a)
  const nb = figureNumber(b)
  if (na !== null && nb !== null) return na === nb
  return a.trim() === b.trim()
}

/* ── Scenario content ──────────────────────────────────────────────────── */

/** Translated scenario content, falling back to the given English text. */
export function ct(key: string, fallback: string): string {
  return i18n.t(key, { ns: 'content', defaultValue: fallback })
}

/**
 * A translation of original-language source material (titles, excerpts), or null in
 * English or when none exists. Source material itself is never replaced.
 */
export function sourceTranslation(key: string): string | null {
  if (currentLanguage() === 'en') return null
  return i18n.exists(key, { ns: 'content', lng: currentLanguage(), fallbackLng: false })
    ? i18n.t(key, { ns: 'content' })
    : null
}

export function sourceTranslationList(key: string): string[] | null {
  if (currentLanguage() === 'en') return null
  if (!i18n.exists(key, { ns: 'content', lng: currentLanguage(), fallbackLng: false })) return null
  const v = i18n.t(key, { ns: 'content', returnObjects: true }) as unknown
  return Array.isArray(v) ? (v as string[]) : null
}

/** Region names and English figures inside a highlight, rewritten for the active locale. */
export function localizeHighlight(h: string): string {
  if (currentLanguage() === 'en') return h
  const exact = sourceTranslation(`highlights.${h}`)
  if (exact) return exact
  let out = h
  for (const region of ['Eastern Visayas', 'Central Luzon', 'Bicol']) {
    out = out.replace(region, ct(`regions.${region}`, region))
  }
  return localizeNumbers(out)
}

/**
 * Replace the listed string fields of each object with getters that return the
 * active language's text from the content file. The English text in the data
 * files remains the fallback.
 */
export function translatable<T extends object>(
  items: T[],
  keyOf: (item: T, index: number) => string,
  fields: (keyof T & string)[],
): T[] {
  items.forEach((item, i) => {
    const base = keyOf(item, i)
    for (const field of fields) {
      const original = item[field] as unknown
      if (original === undefined) continue
      const key = `${base}.${field}`
      Object.defineProperty(item, field, {
        enumerable: true,
        configurable: true,
        get: Array.isArray(original)
          ? () => {
              const v = i18n.t(key, { ns: 'content', returnObjects: true }) as unknown
              return Array.isArray(v) ? v : original
            }
          : () => ct(key, original as string),
      })
    }
  })
  return items
}
