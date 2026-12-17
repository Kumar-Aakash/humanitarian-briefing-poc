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
import { CLAIM_BY_ID, CLAIMS, NOTICE_BY_ID } from '../../data/claims'
import { CLAIM_ORDER, KPI_CLAIMS, SECTIONS, TABLE_CLAIM_IDS } from '../../data/briefing'
import { EVIDENCE_BY_ID } from '../../data/evidence'
import { SCENARIO } from '../../data/scenario'
import { SOURCE_BY_ID } from '../../data/sources'
import { formatDate, splitExcerpt } from '../../lib/format'
import { formatScenarioTime } from '../../lib/time'
import { ROLE_LABEL, STATUS_META } from '../../lib/status'
import { claimStatus, claimValue, useDemo } from '../../state/demo'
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
  const idx = claim ? CLAIM_ORDER.indexOf(claim.id) : -1
  const go = (d: number) => {
    const next = CLAIM_ORDER[(idx + d + CLAIM_ORDER.length) % CLAIM_ORDER.length]
    focusClaim(dispatch, next)
  }
  return (
    <div className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-4">
      <Layers className="size-4 text-accent-600" />
      <div className="text-[13px] font-semibold text-ink-900">Glass Box</div>
      <div className="text-[12px] text-ink-400">· Evidence</div>
      {claim && (
        <div className="ml-auto flex items-center gap-1">
          <span className="mr-1 text-[11.5px] tabular text-ink-500">
            Figure {idx + 1} of {CLAIM_ORDER.length}
          </span>
          <IconButton label="Previous figure" onClick={() => go(-1)}>
            <ChevronLeft className="size-4" />
          </IconButton>
          <IconButton label="Next figure" onClick={() => go(1)}>
            <ChevronRight className="size-4" />
          </IconButton>
          <IconButton label="Close evidence" onClick={() => dispatch({ type: 'selectClaim', id: null })}>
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
      className="flex size-7 items-center justify-center rounded-md text-ink-500 hover:bg-ink-100 hover:text-ink-900"
    >
      {children}
    </button>
  )
}

/* ── Empty state ─────────────────────────────────────────────────────── */

function EmptyState() {
  const { state, dispatch } = useDemo()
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
        <h2 className="mt-4 text-[16px] font-semibold text-ink-950">See where every number comes from</h2>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-600">
          Select any underlined figure in the briefing to trace it to its source document, publication date and the
          exact supporting excerpt.
        </p>
        <div className="mt-4 rounded-md border border-line-soft bg-white px-3 py-2.5 font-serif text-[15px] text-ink-700">
          …and{' '}
          <span className="font-sans text-[14px] font-semibold text-ink-950 underline decoration-ok-500/60 decoration-[1.5px] underline-offset-4">
            320<sup className="ml-px font-mono text-[9.5px] text-ink-400 no-underline">4</sup>
          </span>{' '}
          evacuation centres…
          <div className="mt-1 font-sans text-[11.5px] text-ink-500">
            Underline colour and icon show evidence status · superscript is the citation number
          </div>
        </div>
        {firstFlagged && (
          <button
            type="button"
            onClick={() => focusClaim(dispatch, firstFlagged)}
            className="mt-4 inline-flex h-8 items-center gap-1.5 rounded-md bg-ink-900 px-3 text-[13px] font-medium text-white hover:bg-ink-800"
          >
            Start with the first flagged figure
            <ChevronRight className="size-3.5" />
          </button>
        )}
      </div>

      <div className="mt-6">
        <div className="flex items-baseline justify-between">
          <Eyebrow>Evidence status</Eyebrow>
          <span className="text-[11.5px] text-ink-500">{CLAIMS.length} figures · all linked</span>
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
          Status describes the quality of available evidence, not a model confidence score. All evidence comes from a
          fictional sample dataset.
        </p>
      </div>
    </div>
  )
}

/* ── Selected claim ──────────────────────────────────────────────────── */

function ClaimDetail({ claim }: { claim: Claim }) {
  const { state } = useDemo()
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
          <div className="mt-3 text-[11.5px] text-ink-400">Cited in: {sections.join(' · ')}</div>
        )}
      </div>

      <div className="space-y-5 px-5 pt-5">
        {modified && <ModifiedBox claim={claim} />}

        {/* Assessment */}
        <div>
          <Eyebrow>How the briefing treats this evidence</Eyebrow>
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

function parseNumber(s: string): number | null {
  const m = s.replace(/,/g, '').match(/\d+(\.\d+)?/)
  return m ? Number(m[0]) : null
}

function ConflictCompare({ links, note }: { links: EvidenceLink[]; note?: string }) {
  const rows = links.map((l) => {
    const rec = EVIDENCE_BY_ID[l.id]
    const label = l.highlight ?? rec.value
    return { link: l, rec, src: SOURCE_BY_ID[rec.sourceId], n: parseNumber(label) ?? 0 }
  })
  const max = Math.max(...rows.map((r) => r.n))
  const min = Math.min(...rows.map((r) => r.n))
  const diff = max - min
  return (
    <div className="rounded-lg border border-warn-200 bg-warn-50/60 p-4">
      <div className="flex items-center justify-between">
        <Eyebrow className="text-warn-700">Sources disagree</Eyebrow>
        <span className="text-[11.5px] font-medium text-warn-700 tabular">
          Difference {diff.toLocaleString('en-GB')} ({Math.round((diff / min) * 100)}%)
        </span>
      </div>
      <div className="mt-3 space-y-2.5">
        {rows.map((r) => (
          <div key={r.rec.id}>
            <div className="flex items-baseline justify-between text-[12.5px]">
              <span className="font-medium text-ink-800">
                {r.src.orgShort} <span className="font-normal text-ink-500">· {formatDate(r.src.published)}</span>
              </span>
              <span className="font-semibold tabular text-ink-950">{r.n.toLocaleString('en-GB')}</span>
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
        {note ??
          `The briefing reports the range ${min.toLocaleString('en-GB')}–${max.toLocaleString('en-GB')} and does not average or pick between sources.`}
      </p>
    </div>
  )
}

function DataAge({ claim }: { claim: Claim }) {
  const rec = EVIDENCE_BY_ID[claim.evidence[0].id]
  const src = SOURCE_BY_ID[rec.sourceId]
  const days = Math.round(
    (Date.parse(`${SCENARIO.alertIssued}T00:00:00Z`) - Date.parse(`${src.published}T00:00:00Z`)) / 86_400_000,
  )
  const age = days >= 730 ? `${Math.round(days / 365)} years` : days >= 60 ? `${Math.round(days / 30.4)} months` : `${days} days`
  return (
    <div className="rounded-lg border border-warn-200 bg-warn-50/60 p-4">
      <Eyebrow className="text-warn-700">Data age</Eyebrow>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-[22px] font-semibold tabular text-ink-950">{age}</span>
        <span className="text-[12.5px] text-ink-600">before the crisis alert</span>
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
        Published before the typhoon, so it may not reflect post-disaster conditions. Shown with its date so the panel
        does not mistake it for a current assessment.
      </p>
    </div>
  )
}

function MissingBox() {
  return (
    <div className="rounded-lg border border-dashed border-gap-200 bg-gap-50 p-4">
      <Eyebrow className="text-gap-700">No figure available</Eyebrow>
      <p className="mt-2 text-[12.5px] leading-relaxed text-gap-700">
        No source in the dataset reports this figure. Rather than estimating or extrapolating from other areas,
        the briefing states the gap explicitly. The records below show why the data is missing.
      </p>
    </div>
  )
}

function NoticeAck({ noticeId }: { noticeId: string }) {
  const { state, dispatch } = useDemo()
  const n = NOTICE_BY_ID[noticeId]
  const ack = state.acknowledged[noticeId]
  return (
    <div className="rounded-lg border border-line bg-white p-4 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Eyebrow>Uncertainty notice</Eyebrow>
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
            Acknowledged · {formatScenarioTime(state, ack, true)} · retained in briefing
          </span>
        ) : (
          <button
            type="button"
            disabled={state.approvedAt !== null}
            onClick={() => dispatch({ type: 'acknowledge', noticeId })}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-ink-900 px-3 text-[12.5px] font-medium text-white hover:bg-ink-800"
          >
            <Check className="size-3.5" />
            Acknowledge uncertainty
          </button>
        )}
      </div>
    </div>
  )
}

function EvidenceTrail({ claim }: { claim: Claim }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <Eyebrow>Evidence trail</Eyebrow>
        <span className="text-[11.5px] text-ink-500">
          {claim.evidence.length} record{claim.evidence.length > 1 ? 's' : ''}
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
  const rec = EVIDENCE_BY_ID[link.id]
  const src = SOURCE_BY_ID[rec.sourceId]
  const roleLabel = cs === 'outdated' && link.role === 'primary' ? 'Primary source · outdated' : ROLE_LABEL[link.role]
  return (
    <article className="rounded-lg border border-line bg-white shadow-card">
      <div className="flex items-center justify-between gap-2 border-b border-line-soft px-3.5 py-2">
        <span className={`rounded border px-1.5 py-px text-[10.5px] font-semibold ${ROLE_TONE[link.role]}`}>
          {roleLabel}
        </span>
        <span className="font-mono text-[11px] text-ink-500">{rec.id}</span>
      </div>
      <div className="px-3.5 py-3">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 rounded bg-ink-900 px-1.5 py-0.5 text-[10px] font-semibold text-white">
            {src.orgShort}
          </span>
          <div className="min-w-0">
            <div className="text-[13px] leading-snug font-semibold text-ink-900">{src.title}</div>
            <div className="mt-0.5 flex items-center gap-1 text-[11.5px] text-ink-500">
              <Building2 className="size-3 shrink-0" />
              <span className="truncate">{src.org}</span>
            </div>
          </div>
        </div>

        <blockquote className="mt-3 border-l-2 border-accent-300 pl-3 font-serif text-[14px] leading-relaxed text-ink-700">
          “
          {splitExcerpt(rec.excerpt, link.highlight).map((p, i) =>
            p.mark ? (
              <mark key={i} className="rounded-sm bg-accent-100 px-0.5 font-semibold text-ink-950">
                {p.text}
              </mark>
            ) : (
              <span key={i}>{p.text}</span>
            ),
          )}
          ”
        </blockquote>

        <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-[11.5px]">
          <Field label="Reported figure" value={link.highlight ?? rec.value} strong />
          <Field label="Metric" value={rec.metric} />
          <Field
            label="Published"
            value={formatDate(src.published)}
            icon={<CalendarDays className="size-3" />}
          />
          <Field label="Geographic coverage" value={rec.geography} icon={<MapPin className="size-3" />} />
          {rec.dataYear && <Field label="Data collected" value={rec.dataYear} />}
          <Field label="Location in source" value={rec.location} />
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
          View in source document
          <ArrowUpRight className="size-3" />
        </button>
      </div>
    </article>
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
  return (
    <div className="rounded-lg border border-edit-200 bg-edit-50 p-4">
      <Eyebrow className="text-edit-700">Changed by reviewer</Eyebrow>
      <div className="mt-2 grid grid-cols-2 gap-3 text-[12.5px]">
        <div>
          <div className="text-ink-500">Sourced value</div>
          <div className="mt-0.5 font-semibold tabular text-ink-900">{claim.value}</div>
        </div>
        <div>
          <div className="text-ink-500">Reviewer value</div>
          <div className="mt-0.5 font-semibold tabular text-edit-700">{state.overrides[claim.id]}</div>
        </div>
      </div>
      <p className="mt-3 text-[12px] leading-relaxed text-edit-700">
        This figure no longer matches the cited evidence. It will be marked “Requires re-verification” in the approved
        briefing until a source is added.
      </p>
      {state.approvedAt === null && (
        <button
          type="button"
          onClick={() => dispatch({ type: 'revertFigure', claimId: claim.id })}
          className="mt-3 inline-flex h-7 items-center gap-1.5 rounded-md border border-edit-200 bg-white px-2.5 text-[12px] font-medium text-edit-700 hover:bg-edit-100"
        >
          <RotateCcw className="size-3.5" />
          Revert to sourced value
        </button>
      )}
    </div>
  )
}

/** The selected figure, with an inline editor directly beside it. */
function ClaimValue({ claim, value, modified }: { claim: Claim; value: string; modified: boolean }) {
  const { state, dispatch } = useDemo()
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
  const unchanged = trimmed === value
  const cancel = () => {
    setDraft(value)
    setEditing(false)
  }
  const save = () => {
    if (!trimmed || unchanged) return cancel()
    if (trimmed === claim.value) dispatch({ type: 'revertFigure', claimId: claim.id })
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
          Edit value: {claim.label}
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
            className="inline-flex h-11 items-center gap-1.5 rounded-md bg-edit-600 px-3.5 text-[13px] font-medium text-white hover:bg-edit-700 disabled:bg-ink-200 disabled:text-ink-500"
          >
            <Check className="size-4" />
            Save
          </button>
          <button
            type="button"
            onClick={cancel}
            className="h-11 rounded-md px-2.5 text-[13px] font-medium text-ink-600 hover:bg-ink-50 hover:text-ink-900"
          >
            Cancel
          </button>
        </div>
        <p className="mt-2 flex gap-1.5 text-[11.5px] leading-relaxed text-ink-500">
          <Info className="mt-px size-3.5 shrink-0 text-edit-500" />
          <span>
            Sourced value: <span className="font-medium text-ink-700 tabular">{claim.value}</span>. Saving a different
            value marks this figure “Requires re-verification”; the evidence below is kept unchanged.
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
        {modified && <span className="text-[13px] text-ink-400 line-through">{claim.value}</span>}
      </div>
      {canEdit && (
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="mt-2 inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-line bg-white px-2.5 text-[12.5px] font-medium text-ink-700 shadow-card hover:border-edit-200 hover:bg-edit-50 hover:text-edit-700"
        >
          <PenLine className="size-3.5" />
          Edit value
        </button>
      )}
    </div>
  )
}
