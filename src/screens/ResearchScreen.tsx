import { AnimatePresence, motion } from 'framer-motion'
import { Check, FastForward, Loader2, MapPin } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CLAIMS, NOTICES } from '../data/claims'
import { EVIDENCE } from '../data/evidence'
import { REGION_CHIPS, RESEARCH_SOURCE_ORDER, RESEARCH_STAGES } from '../data/research'
import { BRIEFING } from '../data/scenario'
import { SOURCE_BY_ID } from '../data/sources'
import { formatDate } from '../lib/format'
import { sourceText } from '../i18n/sourceText'
import { STATUS_META } from '../lib/status'
import { useDemo } from '../state/demo'
import { Button, Eyebrow } from '../components/ui'

const TOTAL = RESEARCH_STAGES.reduce((s, st) => s + st.durationMs, 0)
const STARTS = RESEARCH_STAGES.reduce<number[]>((acc, _st, i) => {
  acc.push(i === 0 ? 0 : acc[i - 1] + RESEARCH_STAGES[i - 1].durationMs)
  return acc
}, [])

const RECORDS_BY_SOURCE = EVIDENCE.reduce<Record<string, number>>((acc, e) => {
  acc[e.sourceId] = (acc[e.sourceId] ?? 0) + 1
  return acc
}, {})

/** Progress (0–1) through stage i at time t. */
function stageProgress(i: number, t: number) {
  const st = RESEARCH_STAGES[i]
  return Math.min(1, Math.max(0, (t - STARTS[i]) / st.durationMs))
}

export function ResearchScreen() {
  const { dispatch } = useDemo()
  const { t } = useTranslation()
  const [elapsed, setElapsed] = useState(0)
  const startRef = useRef<number | null>(null)
  const offsetRef = useRef(0)

  useEffect(() => {
    let raf = 0
    const tick = (now: number) => {
      if (startRef.current === null) startRef.current = now
      const t = Math.min(TOTAL, now - startRef.current + offsetRef.current)
      setElapsed(t)
      if (t < TOTAL) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const done = elapsed >= TOTAL

  useEffect(() => {
    if (!done) return
    const id = window.setTimeout(() => dispatch({ type: 'researchComplete' }), 600)
    return () => window.clearTimeout(id)
  }, [done, dispatch])

  const skip = () => {
    offsetRef.current = TOTAL
  }

  const stageIdx = done ? RESEARCH_STAGES.length : RESEARCH_STAGES.findIndex((_, i) => elapsed < STARTS[i] + RESEARCH_STAGES[i].durationMs)
  const pct = Math.round((elapsed / TOTAL) * 100)

  // Derived activity
  const regionsShown = Math.ceil(stageProgress(1, elapsed) * REGION_CHIPS.length)
  const sourcesShown = Math.ceil(stageProgress(2, elapsed) * RESEARCH_SOURCE_ORDER.length)
  const sourcesChecked = Math.floor(stageProgress(3, elapsed) * RESEARCH_SOURCE_ORDER.length)
  const flagsShown = Math.ceil(stageProgress(4, elapsed) * NOTICES.length)
  const recordsFound = useMemo(() => {
    const shown = RESEARCH_SOURCE_ORDER.slice(0, sourcesShown)
    const base = shown.reduce((s, id) => s + (RECORDS_BY_SOURCE[id] ?? 0), 0)
    // The member alert's own record is linked during compilation.
    return base + (stageProgress(5, elapsed) > 0.3 ? RECORDS_BY_SOURCE['S-ALERT'] : 0)
  }, [sourcesShown, elapsed])
  const linked = Math.round(stageProgress(5, elapsed) * CLAIMS.length)

  const counters = [
    { label: t('research.counters.sources'), value: sourcesShown },
    { label: t('research.counters.records'), value: recordsFound },
    { label: t('research.counters.linked'), value: linked },
    { label: t('research.counters.flagged'), value: flagsShown },
  ]

  return (
    <div className="scroll-thin h-full overflow-y-auto">
      <div className="mx-auto max-w-[1240px] px-6 py-8 lg:px-10">
        {/* Overall progress */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-line bg-white px-6 py-5 shadow-card"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>{t('research.eyebrow')}</Eyebrow>
              <h1 className="mt-1.5 text-xl font-semibold tracking-tight text-ink-950">
                {done ? t('research.titleDone') : t('research.titleRunning')}
              </h1>
              <p className="mt-1 text-[13px] text-ink-500">{BRIEFING.title} · {BRIEFING.subtitle}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-[28px] leading-none font-semibold tabular text-ink-950">{pct}%</div>
                <div className="mt-1 text-[12px] text-ink-500">
                  {t('research.stageOf', { n: Math.min(stageIdx + 1, RESEARCH_STAGES.length), total: RESEARCH_STAGES.length })}
                </div>
              </div>
              {!done && (
                <Button variant="ghost" size="sm" onClick={skip} aria-label={t('research.skipAria')}>
                  <FastForward className="size-3.5" />
                  {t('research.skip')}
                </Button>
              )}
            </div>
          </div>
          <div
            className="mt-4 h-1.5 overflow-hidden rounded-full bg-ink-100"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={t('research.progressAria')}
          >
            <div
              className={`h-full rounded-full transition-[background-color] ${done ? 'bg-accent-500' : 'bg-ink-800'}`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </motion.div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Stage list */}
          <motion.ol
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="rounded-xl border border-line bg-white p-2 shadow-card lg:col-span-5"
            aria-label={t('research.stagesAria')}
          >
            {RESEARCH_STAGES.map((st, i) => {
              const state = i < stageIdx ? 'done' : i === stageIdx ? 'active' : 'pending'
              const p = stageProgress(i, elapsed)
              return (
                <li
                  key={st.id}
                  className={`relative flex gap-3.5 rounded-lg px-3.5 py-3 transition-colors ${
                    state === 'active' ? 'bg-ink-50' : ''
                  }`}
                  aria-current={state === 'active' ? 'step' : undefined}
                >
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center">
                    {state === 'done' ? (
                      <motion.span
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="flex size-6 items-center justify-center rounded-full bg-accent-500 text-white"
                      >
                        <Check className="size-3.5" strokeWidth={3} />
                      </motion.span>
                    ) : state === 'active' ? (
                      <span className="flex size-6 items-center justify-center rounded-full border-2 border-ink-800 text-ink-800">
                        <Loader2 className="size-3.5 animate-spin" strokeWidth={2.5} />
                      </span>
                    ) : (
                      <span className="flex size-6 items-center justify-center rounded-full border border-ink-200 text-[11px] font-medium tabular text-ink-400">
                        {i + 1}
                      </span>
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div
                      className={`text-[14px] font-medium ${
                        state === 'pending' ? 'text-ink-400' : 'text-ink-900'
                      }`}
                    >
                      {st.title}
                    </div>
                    <div className={`mt-0.5 text-[12.5px] ${state === 'pending' ? 'text-ink-300' : 'text-ink-500'}`}>
                      {st.detail}
                    </div>
                    {state === 'active' && (
                      <div className="mt-2 h-1 overflow-hidden rounded-full bg-ink-200/70">
                        <div className="h-full rounded-full bg-ink-700" style={{ width: `${p * 100}%` }} />
                      </div>
                    )}
                  </div>
                  <span className="mt-0.5 shrink-0 text-[11px] font-medium text-ink-400">
                    {state === 'done' ? t('research.complete') : state === 'active' ? t('research.inProgress') : ''}
                  </span>
                </li>
              )
            })}
          </motion.ol>

          {/* Activity */}
          <div className="space-y-5 lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {counters.map((c) => (
                <div key={c.label} className="rounded-lg border border-line bg-white px-3.5 py-3 shadow-card">
                  <div className="text-[22px] leading-none font-semibold tabular text-ink-950">{c.value}</div>
                  <div className="mt-1.5 text-[11.5px] leading-tight text-ink-500">{c.label}</div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-line bg-white p-4 shadow-card">
              <div className="flex items-center justify-between gap-3">
                <Eyebrow>{t('research.areas')}</Eyebrow>
                <span className="text-[11px] text-ink-400">{t('research.country')}</span>
              </div>
              <div className="mt-3 flex min-h-[46px] flex-wrap gap-2">
                <AnimatePresence>
                  {REGION_CHIPS.slice(0, regionsShown).map((r) => (
                    <motion.div
                      key={r.code}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 rounded-lg border border-line bg-ink-50/60 px-3 py-1.5"
                    >
                      <MapPin className="size-3.5 text-accent-600" />
                      <div className="leading-tight">
                        <div className="text-[13px] font-medium text-ink-900">{r.name}</div>
                        <div className="text-[11px] text-ink-500">
                          {t('research.provinces', { code: r.code, count: r.provinces })}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {regionsShown === 0 && <div className="self-center text-[12.5px] text-ink-400">{t('research.awaiting')}</div>}
              </div>
            </div>

            <div className="rounded-xl border border-line bg-white p-4 shadow-card">
              <div className="flex items-center justify-between gap-3">
                <Eyebrow>{t('research.collection')}</Eyebrow>
                <span className="text-right text-[11px] text-ink-400">{t('research.collectionTag')}</span>
              </div>
              <div className="mt-3 grid min-h-[60px] grid-cols-1 gap-2 sm:grid-cols-2">
                <AnimatePresence>
                  {RESEARCH_SOURCE_ORDER.slice(0, sourcesShown).map((id, i) => {
                    const src = SOURCE_BY_ID[id]
                    const text = sourceText(src)
                    const checked = i < sourcesChecked || done
                    return (
                      <motion.div
                        key={id}
                        layout
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex items-center gap-2.5 rounded-lg border border-line-soft px-2.5 py-2"
                      >
                        <span className="w-[62px] shrink-0 rounded bg-ink-900 px-1 py-1 text-center text-[10px] leading-tight font-semibold tracking-wide break-words text-white">
                          {text.orgShort}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div
                            className="truncate text-[12.5px] font-medium text-ink-800"
                            title={text.titleTranslation ? `${text.title}\n${text.titleTranslation}` : text.title}
                            lang={text.titleTranslation ? 'en' : undefined}
                          >
                            {text.title}
                          </div>
                          <div className="truncate text-[11px] text-ink-500">
                            {src.kind} · {formatDate(src.published)} ·{' '}
                            {t('research.records', { count: RECORDS_BY_SOURCE[id] })}
                          </div>
                        </div>
                        {checked ? (
                          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-ok-50 text-ok-600" title={t('research.crossChecked')}>
                            <Check className="size-3" strokeWidth={3} aria-label={t('research.crossChecked')} />
                          </span>
                        ) : (
                          <Loader2 className="size-3.5 shrink-0 animate-spin text-ink-400" aria-label={t('research.reading')} />
                        )}
                      </motion.div>
                    )
                  })}
                </AnimatePresence>
                {sourcesShown === 0 && (
                  <div className="self-center text-[12.5px] text-ink-400">{t('research.sourcesWaiting')}</div>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-line bg-white p-4 shadow-card">
              <div className="flex items-center justify-between gap-3">
                <Eyebrow>{t('research.checks')}</Eyebrow>
                <span className="text-right text-[11px] text-ink-400">{t('research.checksTag')}</span>
              </div>
              <ul className="mt-3 min-h-[40px] space-y-1.5">
                <AnimatePresence>
                  {NOTICES.slice(0, flagsShown).map((n) => {
                    const m = STATUS_META[n.kind]
                    const Icon = m.icon
                    return (
                      <motion.li
                        key={n.id}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={`flex items-center gap-2.5 rounded-md border px-3 py-1.5 ${m.border} ${m.bg}`}
                      >
                        <Icon className={`size-3.5 shrink-0 ${m.text}`} strokeWidth={2.25} />
                        <span className={`text-[11px] font-semibold ${m.text}`}>{m.short}</span>
                        <span className="truncate text-[12.5px] text-ink-800">{n.title}</span>
                      </motion.li>
                    )
                  })}
                </AnimatePresence>
                {flagsShown === 0 && <li className="text-[12.5px] text-ink-400">{t('research.checksWaiting')}</li>}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
