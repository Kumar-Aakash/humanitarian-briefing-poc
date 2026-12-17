import { AnimatePresence, motion } from 'framer-motion'
import { BadgeCheck, Droplets, HeartPulse, Home, Route, ShieldAlert, Users, Wheat, type LucideIcon } from 'lucide-react'
import { CLAIM_BY_ID, NOTICES } from '../../data/claims'
import { EVIDENCE } from '../../data/evidence'
import { KPI_CLAIMS, REGIONAL_ROWS, REGIONAL_TOTALS, SECTIONS, TIMELINE } from '../../data/briefing'
import { ALERT, BRIEFING_SUBTITLE, BRIEFING_TITLE, SCENARIO } from '../../data/scenario'
import { SOURCES } from '../../data/sources'
import { formatDate, formatDateTime } from '../../lib/format'
import { formatScenarioTime } from '../../lib/time'
import { STATUS_META } from '../../lib/status'
import { useDemo } from '../../state/demo'
import type { Block, Inline, SectorIcon } from '../../types'
import { EditableText } from './EditableText'
import { Figure } from './Figure'
import { NoticeCallout } from './NoticeCallout'
import { scrollToNotice } from './focus'

const SECTOR_ICONS: Record<SectorIcon, LucideIcon> = {
  food: Wheat,
  shelter: Home,
  water: Droplets,
  health: HeartPulse,
  protection: Users,
  access: Route,
}

export function BriefingDocument() {
  const { state } = useDemo()
  const approved = state.approvedAt !== null

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto my-8 w-full max-w-[860px] rounded-[6px] border border-line bg-paper shadow-paper"
      aria-label="Humanitarian briefing note"
    >
      <AnimatePresence>{approved && <ApprovalBanner />}</AnimatePresence>

      <header className="border-b border-line-soft px-8 pt-9 pb-7 xl:px-12">
        <div className="flex items-center justify-between gap-4">
          <div className="text-[11px] font-semibold tracking-[0.14em] text-accent-700 uppercase">
            Humanitarian Briefing Note
          </div>
          <DocStatus />
        </div>
        <h1 className="mt-4 font-serif text-[34px] leading-[1.12] font-semibold tracking-[-0.01em] text-ink-950">
          {BRIEFING_TITLE}
        </h1>
        <p className="mt-1.5 font-serif text-[19px] text-ink-600">{BRIEFING_SUBTITLE}</p>

        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3.5 text-[12.5px] md:grid-cols-4">
          <Meta label="Country" value={`${ALERT.country} (${ALERT.countryCode})`} />
          <Meta label="Crisis type" value={ALERT.crisisType} />
          <Meta label="Secondary hazards" value={ALERT.secondaryHazards} />
          <Meta label="Crisis severity" value={ALERT.severity} />
          <Meta label="Affected regions" value={ALERT.regions.join(', ')} />
          <Meta label="Submitted by" value={ALERT.submittedBy} />
          <Meta label="Alert reference" value={ALERT.reference} mono />
          <Meta label="Alert issued" value={formatDate(SCENARIO.alertIssued)} />
          <Meta label="Alert received" value={formatDateTime(SCENARIO.alertReceived)} />
          <Meta label="Briefing generated" value={formatDateTime(SCENARIO.briefingGenerated)} />
          <Meta label="Evidence base" value={`${EVIDENCE.length} records · ${SOURCES.length} sources`} />
          <Meta label="Decision window closes" value={formatDateTime(SCENARIO.decisionWindowCloses)} />
        </dl>

        <p className="mt-6 rounded-md border border-dashed border-ink-200 bg-ink-50/60 px-3 py-2 text-[12px] leading-relaxed text-ink-500">
          Illustrative scenario for demonstration. The crisis, statistics and source documents are fictional sample data
          and do not describe a real event.
        </p>
      </header>

      <div className="px-8 pb-14 xl:px-12">
        {SECTIONS.map((section, i) => (
          <section
            key={section.id}
            id={`sec-${section.id}`}
            data-section={section.id}
            className="scroll-mt-6 pt-10"
            aria-labelledby={`h-${section.id}`}
          >
            <h2 id={`h-${section.id}`} className="flex items-baseline gap-3 border-b border-line-soft pb-2.5">
              <span className="font-mono text-[12px] font-medium text-ink-400">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-[19px] font-semibold tracking-tight text-ink-950">{section.title}</span>
            </h2>
            <div className="mt-5">
              {section.blocks.map((b, j) => (
                <BlockView key={'id' in b ? b.id : `${b.type}-${j}`} block={b} />
              ))}
            </div>
          </section>
        ))}

        <footer className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-line-soft pt-5 text-[11.5px] text-ink-400">
          <span>Prepared with Evidence Desk (concept) · AI-assisted draft, subject to human review</span>
          <span>Contains no funding recommendation</span>
        </footer>
      </div>
    </motion.article>
  )
}

function Meta({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <dt className="text-ink-400">{label}</dt>
      <dd className={`mt-0.5 font-medium text-ink-800 ${mono ? 'font-mono text-[11.5px]' : ''}`}>{value}</dd>
    </div>
  )
}

function DocStatus() {
  const { state } = useDemo()
  if (state.approvedAt !== null) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-600 px-2.5 py-1 text-[11.5px] font-semibold text-white">
        <BadgeCheck className="size-3.5" />
        Human Reviewed & Approved
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-ink-50 px-2.5 py-1 text-[11.5px] font-semibold text-ink-700">
      <span className="size-1.5 rounded-full bg-ink-500" />
      AI-Generated Draft
    </span>
  )
}

function ApprovalBanner() {
  const { state } = useDemo()
  const reverify = Object.keys(state.overrides).length
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden rounded-t-[6px]"
    >
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-accent-200 bg-accent-50 px-8 py-3.5 text-[12.5px] text-accent-800 xl:px-12">
        <span className="inline-flex items-center gap-2 font-semibold">
          <BadgeCheck className="size-4" />
          Approved by Demo Reviewer · {formatScenarioTime(state, state.approvedAt!)}
        </span>
        <span>{NOTICES.length} uncertainty notices retained</span>
        {reverify > 0 && (
          <span className="text-edit-700">
            {reverify} reviewer-entered figure{reverify > 1 ? 's' : ''} pending re-verification
          </span>
        )}
        <span className="text-accent-700/80">Approval of briefing content only — not a funding decision</span>
      </div>
    </motion.div>
  )
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'lead':
    case 'p':
      return <Paragraph id={block.id} inl={block.inl} lead={block.type === 'lead'} />
    case 'h3': {
      const Icon = SECTOR_ICONS[block.icon]
      return (
        <h3 className="mt-7 mb-2 flex items-center gap-2 text-[14.5px] font-semibold text-ink-900 first:mt-0">
          <span className="flex size-6 items-center justify-center rounded-md bg-accent-50 text-accent-700">
            <Icon className="size-3.5" strokeWidth={2} />
          </span>
          {block.text}
        </h3>
      )
    }
    case 'notice':
      return <NoticeCallout id={block.id} />
    case 'kpis':
      return <KpiStrip />
    case 'regional-table':
      return <RegionalTable />
    case 'timeline':
      return <Timeline />
    case 'gaps':
      return <GapsTable />
  }
}

function Paragraph({ id, inl, lead }: { id: string; inl: Inline[]; lead?: boolean }) {
  const { state } = useDemo()
  const edited =
    Object.keys(state.textEdits).some((k) => k.startsWith(`${id}.`)) ||
    inl.some((s) => typeof s === 'object' && 'c' in s && state.overrides[s.c])

  return (
    <div className="relative">
      {edited && (
        <span
          className="absolute top-1 -left-5 h-[calc(100%-1.4rem)] w-[3px] rounded-full bg-edit-500/70 xl:-left-7"
          title="Edited by reviewer"
          aria-label="Edited by reviewer"
        />
      )}
      <p
        className={`mb-4 font-serif text-ink-800 ${
          lead ? 'text-[17.5px] leading-[1.7] text-ink-900' : 'text-[16.5px] leading-[1.72]'
        }`}
      >
        {inl.map((seg, i) => {
          if (typeof seg === 'string') return <EditableText key={i} k={`${id}.${i}`} original={seg} />
          if ('b' in seg)
            return (
              <strong key={i} className="font-sans text-[0.92em] font-semibold text-ink-950">
                {seg.b}
              </strong>
            )
          return <Figure key={i} id={seg.c} />
        })}
      </p>
    </div>
  )
}

function KpiStrip() {
  return (
    <div className="mb-7 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line font-sans 2xl:grid-cols-4">
      {KPI_CLAIMS.map((k) => (
        <div key={k.id} className="bg-white px-4 py-4">
          <div className="text-[11.5px] font-medium text-ink-500">{k.label}</div>
          <div className="mt-1.5">
            <Figure id={k.id} variant="kpi" prefix={k.prefix} display={k.display} />
          </div>
          <div className="mt-1 text-[11.5px] text-ink-500">{k.sub}</div>
        </div>
      ))}
    </div>
  )
}

function RegionalTable() {
  return (
    <div className="mt-2 mb-6 overflow-x-auto rounded-lg border border-line font-sans">
      <table className="w-full min-w-[580px] text-[13.5px]">
        <caption className="border-b border-line-soft bg-ink-50/50 px-4 py-2.5 text-left text-[12px] font-medium text-ink-600">
          Table 1 · Impact by region (provisional, 15 December 2026)
        </caption>
        <thead>
          <tr className="border-b border-line text-left text-[11.5px] text-ink-500">
            <th scope="col" className="px-4 py-2.5 font-medium">Region</th>
            <th scope="col" className="px-3 py-2.5 text-right font-medium">People affected</th>
            <th scope="col" className="px-3 py-2.5 text-right font-medium">People displaced</th>
            <th scope="col" className="px-3 py-2.5 text-right font-medium">Houses damaged</th>
            <th scope="col" className="px-4 py-2.5 text-right font-medium">Evacuation centres</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line-soft">
          {REGIONAL_ROWS.map((r) => (
            <tr key={r.region}>
              <th scope="row" className="px-4 py-2.5 text-left">
                <div className="font-semibold text-ink-900">{r.region}</div>
                <div className="text-[11.5px] font-normal text-ink-500">{r.code}</div>
              </th>
              <td className="px-3 py-2.5 text-right"><Figure id={r.affected} variant="table" /></td>
              <td className="px-3 py-2.5 text-right"><Figure id={r.displaced} variant="table" /></td>
              <td className="px-3 py-2.5 text-right"><Figure id={r.houses} variant="table" /></td>
              <td className="px-4 py-2.5 text-right"><Figure id={r.centres} variant="table" /></td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t border-line bg-ink-50/60">
            <th scope="row" className="px-4 py-3 text-left font-semibold text-ink-900">Total</th>
            <td className="px-3 py-3 text-right"><Figure id={REGIONAL_TOTALS.affected} variant="table" /></td>
            <td className="px-3 py-3 text-right"><Figure id={REGIONAL_TOTALS.displaced} variant="table" /></td>
            <td className="px-3 py-3 text-right"><Figure id={REGIONAL_TOTALS.houses} variant="table" /></td>
            <td className="px-4 py-3 text-right"><Figure id={REGIONAL_TOTALS.centres} variant="table" /></td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}

function Timeline() {
  return (
    <div className="mt-2 mb-2 rounded-lg border border-line font-sans">
      <div className="border-b border-line-soft bg-ink-50/50 px-4 py-2.5 text-[12px] font-medium text-ink-600">
        Event timeline (2026)
      </div>
      <ol className="px-4 py-3">
        {TIMELINE.map((t, i) => (
          <li key={t.date} className="flex gap-4 text-[13px]">
            <span className="w-12 shrink-0 pt-px font-mono text-[11.5px] font-medium text-ink-500">{t.date}</span>
            <span className="relative flex w-3 shrink-0 justify-center">
              <span className="mt-1.5 size-[7px] rounded-full border-[1.5px] border-accent-500 bg-white" />
              {i < TIMELINE.length - 1 && <span className="absolute top-4 bottom-0 w-px bg-line" />}
            </span>
            <span className="pb-2.5 text-ink-700">{t.text}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function GapsTable() {
  const { state } = useDemo()
  return (
    <div className="mt-2 mb-6 overflow-hidden rounded-lg border border-line font-sans">
      <ul className="divide-y divide-line-soft">
        {NOTICES.map((n) => {
          const m = STATUS_META[n.kind]
          const Icon = m.icon
          const ack = state.acknowledged[n.id]
          return (
            <li key={n.id} className="grid grid-cols-1 gap-3 px-4 py-3.5 md:grid-cols-[1fr_auto]">
              <div className="flex gap-3">
                <span className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border ${m.border} ${m.bg}`}>
                  <Icon className={`size-3.5 ${m.text}`} strokeWidth={2.25} aria-hidden />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className={`text-[11px] font-semibold tracking-wide uppercase ${m.text}`}>{m.short}</span>
                    <button
                      type="button"
                      onClick={() => scrollToNotice(n.id)}
                      className="text-left text-[13.5px] font-semibold text-ink-900 hover:underline"
                    >
                      {n.title}
                    </button>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-ink-600">
                    <span className="text-ink-400">Affects</span>
                    {n.claimIds.map((cid) => (
                      <span key={cid} className="inline-flex items-center gap-1.5">
                        <Figure id={cid} variant="table" />
                        <span className="text-ink-500">{CLAIM_BY_ID[cid].label.toLowerCase()}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center md:justify-end">
                {ack ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 px-2 py-0.5 text-[11.5px] font-medium text-accent-700">
                    <BadgeCheck className="size-3.5" />
                    Acknowledged {formatScenarioTime(state, ack, true)}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-2 py-0.5 text-[11.5px] font-medium text-ink-500">
                    <ShieldAlert className="size-3.5" />
                    Awaiting reviewer
                  </span>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
