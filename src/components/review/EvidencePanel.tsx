import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Building2,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  FileText,
  Info,
  Layers,
  MapPin,
  PenLine,
  RotateCcw,
  ScanSearch,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { CLAIM_BY_ID, CLAIMS, NOTICE_BY_ID } from '../../data/claims'
import { CLAIM_ORDER, KPI_CLAIMS, SECTIONS, TABLE_CLAIM_IDS } from '../../data/briefing'
import { EVIDENCE_BY_ID } from '../../data/evidence'
import { SCENARIO } from '../../data/scenario'
import { SOURCE_BY_ID } from '../../data/sources'
import { figureNumber, formatNumber, sameFigure } from '../../i18n/locale'
import { excerptText, reportedFigure, sourceText } from '../../i18n/sourceText'
import { formatDate, splitExcerpt } from '../../lib/format'
import { formatScenarioTime } from '../../lib/time'
import { roleLabel, STATUS_META } from '../../lib/status'
import { claimStatus, claimValue, sourcedValue, useDemo } from '../../state/demo'
import type { Claim, ClaimStatus, EvidenceLink } from '../../types'
import { Eyebrow, StatusBadge } from '../ui'
import { focusClaim } from './focus'

export function EvidencePanel() {
  const { state } = useDemo()
  const claim = state.selectedClaimId ? CLAIM_BY_ID[state.selectedClaimId] : null

  return (
    <div className="flex h-full flex-col">
      <PanelHeader claim={claim} />
      <div className="scroll-thin min-h-0 flex-1 overflow-y-auto">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={claim?.id ?? 'empty'}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            {claim ? <ClaimDetail claim={claim} /> : <EmptyState />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

function PanelHeader({ claim }: { claim: Claim | null }) {
  const { dispatch } = useDemo()
  const { t } = useTranslation()
  const idx = claim ? CLAIM_ORDER.indexOf(claim.id) : -1
  const go = (d: number) => {
    const next = CLAIM_ORDER[(idx + d + CLAIM_ORDER.length) % CLAIM_ORDER.length]
    focusClaim(dispatch, next)
  }
  return (
    <div className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-4">
      <Layers className="size-4 text-accent-600" />
      <div className="shrink-0 text-[13px] font-semibold text-ink-900">{t('evidence.glassBox')}</div>
      <div className="truncate text-[12px] text-ink-400">{t('evidence.evidence')}</div>
      {claim && (
        <div className="ml-auto flex items-center gap-1">
          <span className="mr-1 text-[11.5px] whitespace-nowrap tabular text-ink-500">
            {t('evidence.figureOf', { n: idx + 1, total: CLAIM_ORDER.length })}
          </span>
          <IconButton label={t('evidence.previous')} onClick={() => go(-1)}>
            <ChevronLeft className="size-4" />
          </IconButton>
          <IconButton label={t('evidence.next')} onClick={() => go(1)}>
            <ChevronRight className="size-4" />
          </IconButton>
          <IconButton label={t('evidence.closePanel')} onClick={() => dispatch({ type: 'selectClaim', id: null })}>
            <X className="size-4" />
          </IconButton>
        </div>
      )}
    </div>
  )
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="flex size-7 shrink-0 items-center justify-center rounded-md text-ink-500 hover:bg-ink-100 hover:text-ink-900"
    >
      {children}
    </button>
  )
}

/* ── Empty state ─────────────────────────────────────────────────────── */

function EmptyState() {
  const { state, dispatch } = useDemo()
  const { t } = useTranslation()
  const counts = CLAIMS.reduce<Record<ClaimStatus, number>>(
    (acc, c) => {
      acc[claimStatus(state, c.id)]++
      return acc
    },
    { verified: 0, conflicting: 0, outdated: 0, insufficient: 0, reverify: 0 },
  )
  const order: ClaimStatus[] = ['verified', 'conflicting', 'outdated', 'insufficient', 'reverify']
  const firstOf = (s: ClaimStatus) => CLAIM_ORDER.find((id) => claimStatus(state, id) === s)
  const firstFlagged = CLAIM_ORDER.find((id) => claimStatus(state, id) !== 'verified')

  return (
    <div className="px-5 py-6">
      <div className="rounded-lg border border-line bg-gradient-to-b from-ink-50/80 to-white p-5">
        <span className="flex size-10 items-center justify-center rounded-lg bg-white text-accent-600 shadow-card">
          <ScanSearch className="size-5" strokeWidth={1.75} />
        </span>
        <h2 className="mt-4 text-[16px] font-semibold text-ink-950">{t('evidence.emptyTitle')}</h2>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-600">
          {t('evidence.emptyText')}
        </p>
        <div className="mt-4 rounded-md border border-line-soft bg-white px-3 py-2.5 font-serif text-[15px] text-ink-700">
          {t('evidence.sampleBefore')}{' '}
          <span className="font-sans text-[14px] font-semibold text-ink-950 underline decoration-ok-500/60 decoration-[1.5px] underline-offset-4">
            320<sup className="ml-px font-mono text-[9.5px] text-ink-400 no-underline">4</sup>
          </span>{' '}
          {t('evidence.sampleAfter')}
          <div className="mt-1 font-sans text-[11.5px] text-ink-500">
            {t('evidence.legend')}
          </div>
        </div>
        {firstFlagged && (
          <button
            type="button"
            onClick={() => focusClaim(dispatch, firstFlagged)}
            className="mt-4 inline-flex min-h-8 items-center gap-1.5 rounded-md bg-ink-900 px-3 py-1.5 text-left text-[13px] leading-snug font-medium text-white hover:bg-ink-800"
          >
            {t('evidence.startFlagged')}
            <ChevronRight className="size-3.5 shrink-0" />
          </button>
        )}
      </div>

      <div className="mt-6">
        <div className="flex items-baseline justify-between">
          <Eyebrow>{t('evidence.statusTitle')}</Eyebrow>
          <span className="text-[11.5px] text-ink-500">{t('evidence.allLinked', { count: CLAIMS.length })}</span>
        </div>
        <ul className="mt-2.5 divide-y divide-line-soft rounded-lg border border-line">
          {order
            .filter((s) => s !== 'reverify' || counts.reverify > 0)
            .map((s) => {
              const m = STATUS_META[s]
              const Icon = m.icon
              const first = firstOf(s)
              return (
                <li key={s}>
                  <button
                    type="button"
                    disabled={!first}
                    onClick={() => first && focusClaim(dispatch, first)}
                    className="flex w-full items-center gap-3 px-3.5 py-2.5 text-left hover:bg-ink-50 disabled:opacity-50"
                  >
                    <span className={`flex size-7 items-center justify-center rounded-md border ${m.border} ${m.bg}`}>
                      <Icon className={`size-3.5 ${m.text}`} strokeWidth={2.25} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13px] font-medium text-ink-900">{m.label}</span>
                      <span className="block truncate text-[11.5px] text-ink-500">{m.description}</span>
                    </span>
                    <span className="text-[15px] font-semibold tabular text-ink-900">{counts[s]}</span>
                  </button>
                </li>
              )
            })}
        </ul>
        <p className="mt-3 flex gap-2 text-[11.5px] leading-relaxed text-ink-500">
          <Info className="mt-px size-3.5 shrink-0" />
          {t('evidence.statusNote')}
        </p>
      </div>
    </div>
  )
}

/* ── Selected claim ──────────────────────────────────────────────────── */

function ClaimDetail({ claim }: { claim: Claim }) {
  const { state } = useDemo()
  const { t } = useTranslation()
  const status = claimStatus(state, claim.id)
  const value = claimValue(state, claim.id)
  const modified = status === 'reverify'
  const sections = SECTIONS.filter((s) =>
    s.blocks.some(
      (b) =>
        ((b.type === 'p' || b.type === 'lead') && b.inl.some((x) => typeof x === 'object' && 'c' in x && x.c === claim.id)) ||
        (b.type === 'kpis' && KPI_CLAIMS.some((k) => k.id === claim.id)) ||
        (b.type === 'regional-table' && TABLE_CLAIM_IDS.includes(claim.id)),
    ),
  ).map((s) => s.title)

  const conflicting = claim.evidence.filter((l) => l.role === 'conflicting')

  return (
    <div className="pb-8">
      {/* Claim */}
      <div className="border-b border-line-soft px-5 pt-5 pb-5">
        <div className="text-[12.5px] font-medium text-ink-500">{claim.label}</div>
        <ClaimValue claim={claim} value={value} modified={modified} />
        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          <StatusBadge status={status} long />
          <span className="inline-flex items-center gap-1 text-[12px] text-ink-500">
            <MapPin className="size-3" />
            {claim.geography}
          </span>
        </div>
        {sections.length > 0 && (
          <div className="mt-3 text-[11.5px] text-ink-400">{t('evidence.citedIn', { sections: sections.join(' · ') })}</div>
        )}
      </div>

      <div className="space-y-5 px-5 pt-5">
        {modified && <ModifiedBox claim={claim} />}

        {/* Assessment */}
        <div>
          <Eyebrow>{t('evidence.treatment')}</Eyebrow>
          <p className="mt-2 text-[13.5px] leading-relaxed text-ink-700">{claim.assessment}</p>
        </div>

        {claim.status === 'conflicting' && conflicting.length >= 2 && <ConflictCompare links={conflicting} note={claim.conflictNote} />}
        {claim.status === 'outdated' && <DataAge claim={claim} />}
        {claim.status === 'insufficient' && <MissingBox />}

        {claim.noticeId && <NoticeAck noticeId={claim.noticeId} />}

        <EvidenceTrail claim={claim} />
      </div>
    </div>
  )
}

/** The first number in an English-formatted figure or highlight ("Eastern Visayas 65,000" → 65000). */
function parseNumber(s: string): number | null {
  const m = s.match(/\d{1,3}(?:,\d{3})+|\d+/)
  return m ? figureNumber(m[0].replace(/,/g, '')) : null
}

function ConflictCompare({ links, note }: { links: EvidenceLink[]; note?: string }) {
  const { t } = useTranslation()
  const rows = links.map((l) => {
    const rec = EVIDENCE_BY_ID[l.id]
    const label = l.highlight ?? rec.value
    return { link: l, rec, src: sourceText(SOURCE_BY_ID[rec.sourceId]), published: SOURCE_BY_ID[rec.sourceId].published, n: parseNumber(label) ?? 0 }
  })
  const max = Math.max(...rows.map((r) => r.n))
  const min = Math.min(...rows.map((r) => r.n))
  const diff = max - min
  return (
    <div className="rounded-lg border border-warn-200 bg-warn-50/60 p-4">
      <div className="flex items-center justify-between">
        <Eyebrow className="text-warn-700">{t('evidence.disagree')}</Eyebrow>
        <span className="text-[11.5px] font-medium text-warn-700 tabular">
          {t('evidence.difference', { diff: formatNumber(diff), pct: formatNumber(Math.round((diff / min) * 100)) })}
        </span>
      </div>
      <div className="mt-3 space-y-2.5">
        {rows.map((r) => (
          <div key={r.rec.id}>
            <div className="flex items-baseline justify-between text-[12.5px]">
              <span className="font-medium text-ink-800">
                {r.src.orgShort} <span className="font-normal text-ink-500">· {formatDate(r.published)}</span>
              </span>
              <span className="font-semibold tabular text-ink-950">{formatNumber(r.n)}</span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-white">
              <motion.div
                className="h-full rounded-full bg-warn-500/80"
                initial={{ width: 0 }}
                animate={{ width: `${(r.n / max) * 100}%` }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[12px] leading-relaxed text-warn-700">
        {note ?? t('evidence.rangeNote', { min: formatNumber(min), max: formatNumber(max) })}
      </p>
    </div>
  )
}

function DataAge({ claim }: { claim: Claim }) {
  const { t } = useTranslation()
  const rec = EVIDENCE_BY_ID[claim.evidence[0].id]
  const src = SOURCE_BY_ID[rec.sourceId]
  const days = Math.round(
    (Date.parse(`${SCENARIO.alertIssued}T00:00:00Z`) - Date.parse(`${src.published}T00:00:00Z`)) / 86_400_000,
  )
  const age =
    days >= 730
      ? t('evidence.years', { count: Math.round(days / 365) })
      : days >= 60
        ? t('evidence.months', { count: Math.round(days / 30.4) })
        : t('evidence.days', { count: days })
  return (
    <div className="rounded-lg border border-warn-200 bg-warn-50/60 p-4">
      <Eyebrow className="text-warn-700">{t('evidence.dataAge')}</Eyebrow>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
        <span className="text-[22px] font-semibold tabular text-ink-950">{age}</span>
        <span className="text-[12.5px] text-ink-600">{t('evidence.beforeAlert')}</span>
      </div>
      <div className="mt-3 flex items-center gap-2 text-[11px] text-ink-500 tabular">
        <span>{formatDate(src.published)}</span>
        <div className="relative h-1.5 flex-1 rounded-full bg-white">
          <div className="absolute inset-y-0 left-0 w-full rounded-full bg-gradient-to-r from-warn-500/80 to-warn-200" />
          <span className="absolute -top-[3px] left-0 size-3 rounded-full border-2 border-white bg-warn-500" />
          <span className="absolute -top-[3px] right-0 size-3 rounded-full border-2 border-white bg-ink-800" />
        </div>
        <span>{formatDate(SCENARIO.alertIssued)}</span>
      </div>
      <p className="mt-3 text-[12px] leading-relaxed text-warn-700">
        {t('evidence.dataAgeNote')}
      </p>
    </div>
  )
}

function MissingBox() {
  const { t } = useTranslation()
  return (
    <div className="rounded-lg border border-dashed border-gap-200 bg-gap-50 p-4">
      <Eyebrow className="text-gap-700">{t('evidence.noFigure')}</Eyebrow>
      <p className="mt-2 text-[12.5px] leading-relaxed text-gap-700">
        {t('evidence.missingNote')}
      </p>
    </div>
  )
}

function NoticeAck({ noticeId }: { noticeId: string }) {
  const { state, dispatch } = useDemo()
  const { t } = useTranslation()
  const n = NOTICE_BY_ID[noticeId]
  const ack = state.acknowledged[noticeId]
  return (
    <div className="rounded-lg border border-line bg-white p-4 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Eyebrow>{t('evidence.uncertainty')}</Eyebrow>
          <div className="mt-1.5 text-[13.5px] font-semibold text-ink-900">{n.title}</div>
        </div>
      </div>
      <p className="mt-1 text-[12.5px] leading-relaxed text-ink-600">{n.recommendation}</p>
      <div className="mt-3">
        {ack ? (
          <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-accent-700">
            <span className="flex size-4 items-center justify-center rounded-full bg-accent-500 text-white">
              <Check className="size-2.5" strokeWidth={3.5} />
            </span>
            {t('evidence.ackRetained', { time: formatScenarioTime(state, ack, true) })}
          </span>
        ) : (
          <button
            type="button"
            disabled={state.approvedAt !== null}
            onClick={() => dispatch({ type: 'acknowledge', noticeId })}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-ink-900 px-3 text-[12.5px] font-medium text-white hover:bg-ink-800"
          >
            <Check className="size-3.5" />
            {t('notice.acknowledge')}
          </button>
        )}
      </div>
    </div>
  )
}

function EvidenceTrail({ claim }: { claim: Claim }) {
  const { t } = useTranslation()
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <Eyebrow>{t('evidence.trail')}</Eyebrow>
        <span className="text-[11.5px] text-ink-500">
          {t('evidence.records', { count: claim.evidence.length })}
        </span>
      </div>
      <div className="relative mt-3">
        {/* connector from claim to records */}
        <div className="absolute top-0 bottom-6 left-[11px] w-px bg-ink-200" aria-hidden />
        <ol className="space-y-3">
          {claim.evidence.map((link, i) => (
            <motion.li
              key={link.id + i}
              className="relative pl-8"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 + i * 0.07, duration: 0.25 }}
            >
              <span
                className="absolute top-4 left-[6px] size-[11px] rounded-full border-2 border-white bg-ink-300 ring-1 ring-ink-200"
                aria-hidden
              />
              <span className="absolute top-[21px] left-[12px] h-px w-[18px] bg-ink-200" aria-hidden />
              <EvidenceCard link={link} claimStatus={claim.status} />
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  )
}

const ROLE_TONE: Record<EvidenceLink['role'], string> = {
  primary: 'text-ok-700 bg-ok-50 border-ok-200',
  corroborating: 'text-ok-700 bg-ok-50 border-ok-200',
  conflicting: 'text-warn-700 bg-warn-50 border-warn-200',
  context: 'text-ink-600 bg-ink-50 border-ink-200',
  gap: 'text-gap-700 bg-gap-50 border-gap-200',
}

function EvidenceCard({ link, claimStatus: cs }: { link: EvidenceLink; claimStatus: Claim['status'] }) {
  const { dispatch } = useDemo()
  const { t } = useTranslation()
  const rec = EVIDENCE_BY_ID[link.id]
  const src = SOURCE_BY_ID[rec.sourceId]
  const text = sourceText(src)
  const quote = excerptText(rec, src.id, link.highlight)
  const roleText = cs === 'outdated' && link.role === 'primary' ? roleLabel('primaryOutdated') : roleLabel(link.role)
  return (
    <article className="rounded-lg border border-line bg-white shadow-card">
      <div className="flex items-center justify-between gap-2 border-b border-line-soft px-3.5 py-2">
        <span className={`rounded border px-1.5 py-px text-[10.5px] font-semibold ${ROLE_TONE[link.role]}`}>
          {roleText}
        </span>
        <span className="font-mono text-[11px] text-ink-500">{rec.id}</span>
      </div>
      <div className="px-3.5 py-3">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 shrink-0 rounded bg-ink-900 px-1.5 py-0.5 text-[10px] font-semibold text-white">
            {text.orgShort}
          </span>
          <div className="min-w-0">
            <div className="text-[13px] leading-snug font-semibold text-ink-900" lang={text.titleTranslation ? 'en' : undefined}>
              {text.title}
            </div>
            {text.titleTranslation && (
              <div className="mt-0.5 text-[12px] leading-snug text-ink-500 italic">
                <span className="sr-only">
                  {t('evidence.translatedTitle')}
                  {t('approve.labelSep')}
                </span>
                {text.titleTranslation}
              </div>
            )}
            <div className="mt-0.5 flex items-center gap-1 text-[11.5px] text-ink-500">
              <Building2 className="size-3 shrink-0" />
              <span className="truncate">{text.org}</span>
            </div>
          </div>
        </div>

        {quote.translation && (
          <div className="mt-3 text-[10.5px] font-semibold tracking-wide text-ink-400 uppercase">
            {t('evidence.originalExcerpt')}
          </div>
        )}
        <blockquote
          className={`${quote.translation ? 'mt-1.5' : 'mt-3'} border-l-2 border-accent-300 pl-3 font-serif text-[14px] leading-relaxed text-ink-700`}
          lang={quote.translation ? 'en' : undefined}
        >
          <Excerpt excerpt={quote.excerpt} highlight={quote.highlight} original={!!quote.translation} />
        </blockquote>

        {quote.translation && (
          <div className="mt-3 rounded-md border border-dashed border-ink-200 bg-ink-50/60 px-3 py-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-2 text-[10.5px] font-semibold tracking-wide text-ink-500 uppercase">
              <span>{t('evidence.translation')}</span>
            </div>
            <p className="mt-1 font-serif text-[13px] leading-relaxed text-ink-600">
              <Excerpt excerpt={quote.translation.excerpt} highlight={quote.translation.highlight} subtle />
            </p>
            <p className="mt-1.5 text-[10.5px] text-ink-400">{t('evidence.translationNote')}</p>
          </div>
        )}

        <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-[11.5px]">
          <Field label={t('evidence.reported')} value={reportedFigure(rec, link.highlight)} strong />
          <Field label={t('evidence.metric')} value={rec.metric} />
          <Field
            label={t('evidence.published')}
            value={formatDate(src.published)}
            icon={<CalendarDays className="size-3" />}
          />
          <Field label={t('evidence.coverage')} value={rec.geography} icon={<MapPin className="size-3" />} />
          {rec.dataYear && <Field label={t('evidence.collected')} value={rec.dataYear} />}
          <Field label={t('evidence.location')} value={rec.location} />
        </dl>

        {rec.note && (
          <p className="mt-3 flex gap-1.5 rounded-md bg-ink-50 px-2.5 py-2 text-[11.5px] leading-relaxed text-ink-600">
            <Info className="mt-px size-3.5 shrink-0 text-ink-400" />
            {rec.note}
          </p>
        )}

        <button
          type="button"
          onClick={() => dispatch({ type: 'openSource', evidenceId: rec.id, highlight: link.highlight })}
          className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-accent-700 hover:text-accent-800 hover:underline"
        >
          <FileText className="size-3.5" />
          {t('evidence.viewSource')}
          <ArrowUpRight className="size-3" />
        </button>
      </div>
    </article>
  )
}

/** An excerpt in quotation marks, with the cited figure highlighted. */
function Excerpt({
  excerpt,
  highlight,
  subtle,
  original,
}: {
  excerpt: string
  highlight?: string
  subtle?: boolean
  /** English original shown in another interface language: keep English quotation marks. */
  original?: boolean
}) {
  const { t } = useTranslation()
  const [open, close] = t('evidence.quotes', { returnObjects: true, lng: original ? 'en' : undefined }) as unknown as [
    string,
    string,
  ]
  return (
    <>
      {open}
      {splitExcerpt(excerpt, highlight).map((p, i) =>
        p.mark ? (
          <mark
            key={i}
            className={`rounded-sm px-0.5 font-semibold ${subtle ? 'bg-accent-50 text-ink-800' : 'bg-accent-100 text-ink-950'}`}
          >
            {p.text}
          </mark>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
      {close}
    </>
  )
}

function Field({
  label,
  value,
  strong,
  icon,
}: {
  label: string
  value: string
  strong?: boolean
  icon?: ReactNode
}) {
  return (
    <div className="min-w-0">
      <dt className="text-ink-400">{label}</dt>
      <dd className={`mt-0.5 flex items-center gap-1 ${strong ? 'font-semibold text-ink-950' : 'text-ink-700'}`}>
        {icon && <span className="shrink-0 text-ink-400">{icon}</span>}
        <span className="min-w-0">{value}</span>
      </dd>
    </div>
  )
}

function ModifiedBox({ claim }: { claim: Claim }) {
  const { state, dispatch } = useDemo()
  const { t } = useTranslation()
  return (
    <div className="rounded-lg border border-edit-200 bg-edit-50 p-4">
      <Eyebrow className="text-edit-700">{t('evidence.changed')}</Eyebrow>
      <div className="mt-2 grid grid-cols-2 gap-3 text-[12.5px]">
        <div>
          <div className="text-ink-500">{t('evidence.sourced')}</div>
          <div className="mt-0.5 font-semibold tabular text-ink-900">{sourcedValue(claim.id)}</div>
        </div>
        <div>
          <div className="text-ink-500">{t('evidence.reviewerValue')}</div>
          <div className="mt-0.5 font-semibold tabular text-edit-700">{claimValue(state, claim.id)}</div>
        </div>
      </div>
      <p className="mt-3 text-[12px] leading-relaxed text-edit-700">
        {t('evidence.changedNote')}
      </p>
      {state.approvedAt === null && (
        <button
          type="button"
          onClick={() => dispatch({ type: 'revertFigure', claimId: claim.id })}
          className="mt-3 inline-flex h-7 items-center gap-1.5 rounded-md border border-edit-200 bg-white px-2.5 text-[12px] font-medium text-edit-700 hover:bg-edit-100"
        >
          <RotateCcw className="size-3.5" />
          {t('evidence.revert')}
        </button>
      )}
    </div>
  )
}

/** The selected figure, with an inline editor directly beside it. */
function ClaimValue({ claim, value, modified }: { claim: Claim; value: string; modified: boolean }) {
  const { state, dispatch } = useDemo()
  const { t } = useTranslation()
  const canEdit = state.approvedAt === null
  const [editing, setEditing] = useState(canEdit && state.editMode)
  const [draft, setDraft] = useState(value)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setDraft(value)
  }, [value, claim.id])
  useEffect(() => {
    if (state.editMode && canEdit) setEditing(true)
  }, [state.editMode, canEdit])
  useEffect(() => {
    if (editing) inputRef.current?.select()
  }, [editing])

  const trimmed = draft.trim()
  const unchanged = sameFigure(trimmed, value)
  const cancel = () => {
    setDraft(value)
    setEditing(false)
  }
  const save = () => {
    if (!trimmed || unchanged) return cancel()
    if (sameFigure(trimmed, claim.value) || trimmed === sourcedValue(claim.id))
      dispatch({ type: 'revertFigure', claimId: claim.id })
    else dispatch({ type: 'overrideFigure', claimId: claim.id, value: trimmed })
    setEditing(false)
  }

  if (editing && canEdit) {
    return (
      <form
        className="mt-1.5"
        onSubmit={(e) => {
          e.preventDefault()
          save()
        }}
      >
        <label htmlFor={`edit-${claim.id}`} className="sr-only">
          {t('evidence.editLabel', { label: claim.label })}
        </label>
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            id={`edit-${claim.id}`}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                e.stopPropagation()
                cancel()
              }
            }}
            autoComplete="off"
            className="h-11 min-w-0 flex-1 rounded-md border border-edit-200 bg-white px-3 font-serif text-[24px] font-semibold tracking-tight text-ink-950 tabular shadow-card focus:border-edit-500 focus:ring-2 focus:ring-edit-200 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!trimmed || unchanged}
            className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-md bg-edit-600 px-3.5 text-[13px] font-medium text-white hover:bg-edit-700 disabled:bg-ink-200 disabled:text-ink-500"
          >
            <Check className="size-4" />
            {t('evidence.save')}
          </button>
          <button
            type="button"
            onClick={cancel}
            className="h-11 shrink-0 rounded-md px-2.5 text-[13px] font-medium text-ink-600 hover:bg-ink-50 hover:text-ink-900"
          >
            {t('common.cancel')}
          </button>
        </div>
        <p className="mt-2 flex gap-1.5 text-[11.5px] leading-relaxed text-ink-500">
          <Info className="mt-px size-3.5 shrink-0 text-edit-500" />
          <span>
            <Trans
              i18nKey="evidence.editInfo"
              values={{ value: sourcedValue(claim.id) }}
              components={{ b: <span className="font-medium text-ink-700 tabular" /> }}
            />
          </span>
        </p>
      </form>
    )
  }

  return (
    <div className="mt-1 flex items-start justify-between gap-3">
      <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
        <span
          className={`font-serif text-[32px] leading-tight font-semibold tracking-tight ${
            claim.status === 'insufficient' && !modified ? 'text-gap-700 italic' : 'text-ink-950'
          }`}
        >
          {value}
        </span>
        {modified && <span className="text-[13px] text-ink-400 line-through">{sourcedValue(claim.id)}</span>}
      </div>
      {canEdit && (
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="mt-2 inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-line bg-white px-2.5 text-[12.5px] font-medium text-ink-700 shadow-card hover:border-edit-200 hover:bg-edit-50 hover:text-edit-700"
        >
          <PenLine className="size-3.5" />
          {t('evidence.editValue')}
        </button>
      )}
    </div>
  )
}
