import { Check, Eye, PenLine } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { CLAIMS, NOTICES } from '../../data/claims'
import { SECTIONS } from '../../data/briefing'
import { STATUS_META } from '../../lib/status'
import { reviewProgress, useDemo } from '../../state/demo'
import { Eyebrow } from '../ui'
import { scrollToNotice } from './focus'

/** Notices that appear in each section, for the small flag indicators. */
const SECTION_NOTICES: Record<string, string[]> = Object.fromEntries(
  SECTIONS.map((s) => [s.id, s.blocks.filter((b) => b.type === 'notice').map((b) => (b as { id: string }).id)]),
)

export function SectionNav({ active, onNavigate }: { active: string; onNavigate: (id: string) => void }) {
  const { state } = useDemo()
  const { t } = useTranslation()
  const progress = reviewProgress(state)
  const edits = Object.keys(state.textEdits).length
  const figureEdits = Object.keys(state.overrides).length
  const pct = (progress.done / progress.total) * 100

  return (
    <div className="px-4 py-5">
      <Eyebrow className="px-2">{t('nav.contents')}</Eyebrow>
      <nav aria-label={t('nav.sectionsAria')} className="mt-2">
        <ul className="space-y-px">
          {SECTIONS.map((s, i) => {
            const isActive = active === s.id
            const notices = SECTION_NOTICES[s.id] ?? []
            const pending = notices.filter((n) => !state.acknowledged[n]).length
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(s.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative flex w-full items-start gap-2.5 rounded-md px-2 py-[7px] text-left text-[13px] transition-colors ${
                    isActive ? 'bg-ink-100/80 font-medium text-ink-950' : 'text-ink-600 hover:bg-ink-50 hover:text-ink-900'
                  }`}
                >
                  {isActive && <span className="absolute top-1.5 bottom-1.5 left-0 w-[2px] rounded-full bg-accent-500" />}
                  <span className="w-4 shrink-0 pt-px font-mono text-[10.5px] text-ink-400">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex-1 leading-snug">{s.title}</span>
                  {notices.length > 0 &&
                    (pending > 0 ? (
                      <span
                        className="rounded-full bg-warn-100 px-1.5 text-[10.5px] font-semibold tabular text-warn-700"
                        title={t('nav.pending', { count: pending })}
                      >
                        {pending}
                      </span>
                    ) : (
                      <Check className="size-3.5 text-accent-600" aria-label={t('nav.allAck')} />
                    ))}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="mt-7 border-t border-line-soft pt-5">
        <div className="flex items-baseline justify-between px-2">
          <Eyebrow>{t('nav.progress')}</Eyebrow>
          <span className="text-[11.5px] font-medium tabular text-ink-600">
            {progress.done}/{progress.total}
          </span>
        </div>
        <div className="mx-2 mt-2.5 h-1.5 overflow-hidden rounded-full bg-ink-100">
          <div
            className="h-full rounded-full bg-accent-500 transition-[width] duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-2 px-2 text-[11.5px] text-ink-500">
          {progress.complete ? t('nav.allDone') : t('nav.ackEach')}
        </p>
        <ul className="mt-3 space-y-px">
          {NOTICES.map((n) => {
            const done = !!state.acknowledged[n.id]
            const m = STATUS_META[n.kind]
            const Icon = m.icon
            return (
              <li key={n.id}>
                <button
                  type="button"
                  onClick={() => scrollToNotice(n.id)}
                  className="flex w-full items-start gap-2.5 rounded-md px-2 py-1.5 text-left hover:bg-ink-50"
                >
                  <span
                    className={`mt-px flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      done ? 'border-accent-500 bg-accent-500 text-white' : 'border-ink-300 bg-white'
                    }`}
                  >
                    {done && <Check className="size-2.5" strokeWidth={3.5} />}
                  </span>
                  <span className={`text-[12px] leading-snug ${done ? 'text-ink-500' : 'text-ink-800'}`}>
                    <Icon className={`mr-1 inline size-3 align-[-1px] ${m.text}`} strokeWidth={2.5} aria-label={m.short} />
                    {n.title}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="mt-6 space-y-2 border-t border-line-soft px-2 pt-5 text-[12px] text-ink-600">
        <div className="flex items-center gap-2">
          <Eye className="size-3.5 text-ink-400" />
          <span className="flex-1">{t('nav.inspected')}</span>
          <span className="font-medium tabular text-ink-900">
            {state.viewed.length}/{CLAIMS.length}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <PenLine className="size-3.5 text-ink-400" />
          <span className="flex-1">{t('nav.edits')}</span>
          <span className="shrink-0 font-medium tabular text-ink-900">
            {edits + figureEdits}
            {figureEdits > 0 && (
              <span className="ml-1 font-normal text-edit-600">{t('nav.figureEdits', { count: figureEdits })}</span>
            )}
          </span>
        </div>
      </div>
    </div>
  )
}
