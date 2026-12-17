import type { EvidenceRecord, Source } from '../types'
import { localizeHighlight, localizeNumbers, sourceTranslation, sourceTranslationList } from './locale'

/**
 * The member alert is supplied in both English and French, so its French text is
 * an alternative version of the document. Every other source is an English
 * original: its wording is shown as published and a French translation, when
 * available, is shown beside it and labelled as unofficial.
 */
export function isBilingualSource(sourceId: string): boolean {
  return sourceId === 'S-ALERT'
}

export interface SourceText {
  org: string
  orgShort: string
  title: string
  summary: string
  continuation: string[]
  /** Unofficial translations of original-language text (null in English or for bilingual sources). */
  titleTranslation: string | null
  summaryTranslation: string | null
}

export function sourceText(src: Source): SourceText {
  const key = `sources.${src.id}`
  if (isBilingualSource(src.id)) {
    return {
      org: sourceTranslation(`${key}.org`) ?? src.org,
      orgShort: sourceTranslation(`${key}.orgShort`) ?? src.orgShort,
      title: sourceTranslation(`${key}.title`) ?? src.title,
      summary: sourceTranslation(`${key}.summary`) ?? src.summary,
      continuation: sourceTranslationList(`${key}.continuation`) ?? src.continuation ?? [],
      titleTranslation: null,
      summaryTranslation: null,
    }
  }
  return {
    org: src.org,
    orgShort: src.orgShort,
    title: src.title,
    summary: src.summary,
    continuation: src.continuation ?? [],
    titleTranslation: sourceTranslation(`${key}.title`),
    summaryTranslation: sourceTranslation(`${key}.summary`),
  }
}

export interface ExcerptText {
  /** Excerpt as shown in the source document. */
  excerpt: string
  /** Highlight to mark within `excerpt`. */
  highlight?: string
  /** Unofficial translation, with its own highlight (null when not needed). */
  translation: { excerpt: string; highlight?: string } | null
}

export function excerptText(rec: EvidenceRecord, sourceId: string, highlight?: string): ExcerptText {
  const translated = sourceTranslation(`evidence.${rec.id}.excerpt`)
  const localHighlight = highlight ? localizeHighlight(highlight) : undefined
  if (isBilingualSource(sourceId)) {
    return translated
      ? { excerpt: translated, highlight: localHighlight, translation: null }
      : { excerpt: rec.excerpt, highlight, translation: null }
  }
  return {
    excerpt: rec.excerpt,
    highlight,
    translation: translated ? { excerpt: translated, highlight: localHighlight } : null,
  }
}

/** The reported figure for an evidence link, formatted for the active language. */
export function reportedFigure(rec: EvidenceRecord, highlight?: string): string {
  if (highlight) return localizeHighlight(highlight)
  return sourceTranslation(`evidence.${rec.id}.value`) ?? localizeNumbers(rec.value)
}
