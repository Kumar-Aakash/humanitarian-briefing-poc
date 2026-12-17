/**
 * Connects the scenario data to the translation files. Display fields become
 * getters that return the active language's text; ids, figures, statuses and
 * evidence links stay language-neutral, so switching language never touches
 * the reviewer's progress. Original source material (document titles, summaries
 * and excerpts) is deliberately not bound: it is shown as published, with any
 * translation displayed separately and labelled as such.
 */
import { KPI_CLAIMS, REGIONAL_ROWS, SECTIONS, TIMELINE } from '../data/briefing'
import { CLAIMS, NOTICES } from '../data/claims'
import { EVIDENCE } from '../data/evidence'
import { REGION_CHIPS, RESEARCH_STAGES } from '../data/research'
import { ALERT, BRIEFING } from '../data/scenario'
import { SOURCES } from '../data/sources'
import type { Block, Inline } from '../types'
import i18n from './index'
import { translatable } from './locale'

translatable(CLAIMS, (c) => `claims.${c.id}`, ['label', 'geography', 'assessment', 'conflictNote'])
translatable(NOTICES, (n) => `notices.${n.id}`, ['title', 'body', 'recommendation'])
translatable(EVIDENCE, (e) => `evidence.${e.id}`, ['metric', 'geography', 'location', 'note'])
translatable(SOURCES, (s) => `sources.${s.id}`, ['kind', 'coverage'])
translatable(RESEARCH_STAGES, (s) => `research.stages.${s.id}`, ['title', 'detail'])
translatable(KPI_CLAIMS, (k) => `briefing.kpis.${k.id}`, ['label', 'sub'])
translatable([BRIEFING], () => 'briefing', ['title', 'subtitle'])
translatable([ALERT], () => 'alert', [
  'fileName',
  'fileSize',
  'submittedByNote',
  'crisisType',
  'secondaryHazards',
  'severity',
  'country',
  'regions',
  'needs',
  'alertDate',
  'summary',
])

/* Fields whose translation key is the value itself, not a child of the item. */
function bindKey<T extends object>(item: T, field: keyof T & string, key: string) {
  const original = item[field] as unknown as string
  Object.defineProperty(item, field, {
    enumerable: true,
    configurable: true,
    get: () => i18n.t(key, { ns: 'content', defaultValue: original }),
  })
}
REGION_CHIPS.forEach((r) => bindKey(r, 'name', `regions.${r.name}`))
REGIONAL_ROWS.forEach((r) => bindKey(r, 'region', `regions.${r.region}`))
TIMELINE.forEach((t, i) => bindKey(t, 'text', `briefing.timeline.${i}`))
SECTIONS.forEach((s) => bindKey(s, 'title', `briefing.sections.${s.id}`))

/* Briefing paragraphs: "{claimId}" marks a figure, "**text**" a bold lead-in. */
const parsed = new Map<string, Inline[]>()
function parseTemplate(tpl: string): Inline[] {
  let out = parsed.get(tpl)
  if (out) return out
  out = tpl
    .split(/(\{[a-z0-9-]+\}|\*\*[^*]+\*\*)/)
    .filter(Boolean)
    .map((part): Inline => {
      if (part.startsWith('{')) return { c: part.slice(1, -1) }
      if (part.startsWith('**')) return { b: part.slice(2, -2) }
      return part
    })
  parsed.set(tpl, out)
  return out
}

for (const section of SECTIONS) {
  for (const block of section.blocks as Block[]) {
    if (block.type === 'p' || block.type === 'lead') {
      const original = block.inl
      const key = `briefing.blocks.${block.id}`
      Object.defineProperty(block, 'inl', {
        enumerable: true,
        configurable: true,
        get: () => {
          const tpl = i18n.t(key, { ns: 'content', defaultValue: '' })
          return tpl ? parseTemplate(tpl) : original
        },
      })
    } else if (block.type === 'h3') {
      bindKey(block, 'text', `briefing.blocks.${block.id}`)
    }
  }
}
