import { motion } from 'framer-motion'
import { BadgeCheck, Check, CircleAlert, Clock, Landmark, PenLine, RotateCcw, X } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { CLAIM_BY_ID, CLAIMS, NOTICES } from '../../data/claims'
import { SCENARIO } from '../../data/scenario'
import { formatElapsed } from '../../lib/format'
import { formatScenarioTime } from '../../lib/time'
import { STATUS_META } from '../../lib/status'
import { claimValue, reviewProgress, sourcedValue, useDemo } from '../../state/demo'
import { Modal } from '../Modal'
import { Button } from '../ui'

export function ApproveDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { state, dispatch } = useDemo()
  const { t } = useTranslation()
  const [confirmed, setConfirmed] = useState(false)
  const progress = reviewProgress(state)
  const modified = Object.keys(state.overrides)
  const textEdits = Object.keys(state.textEdits).length

  useEffect(() => {
    if (open) setConfirmed(false)
  }, [open])

  const canApprove = progress.complete && confirmed

  return (
    <Modal open={open} onClose={onClose} labelledBy="approve-title" width="max-w-xl">
      <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
        <div>
          <h2 id="approve-title" className="text-[17px] font-semibold text-ink-950">
            {t('approve.title')}
          </h2>
          <p className="mt-1 text-[13px] text-ink-500">{t('approve.sub')}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md p-1.5 text-ink-400 hover:bg-ink-50 hover:text-ink-800"
          aria-label={t('common.close')}
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="scroll-thin space-y-5 overflow-y-auto px-6 py-5">
        <div>
          <div className="flex items-baseline justify-between">
            <span className="text-[13px] font-semibold text-ink-900">{t('approve.notices')}</span>
            <span className={`text-[12px] font-medium tabular ${progress.complete ? 'text-accent-700' : 'text-warn-700'}`}>
              {t('approve.ackOf', { done: progress.done, total: progress.total })}
            </span>
          </div>
          <ul className="mt-2 divide-y divide-line-soft rounded-lg border border-line">
            {NOTICES.map((n) => {
              const ack = state.acknowledged[n.id]
              const Icon = STATUS_META[n.kind].icon
              return (
                <li key={n.id} className="flex items-center gap-3 px-3.5 py-2">
                  <Icon className={`size-3.5 shrink-0 ${STATUS_META[n.kind].text}`} strokeWidth={2.25} />
                  <span className="flex-1 text-[12.5px] text-ink-800">{n.title}</span>
                  {ack ? (
                    <span className="inline-flex shrink-0 items-center gap-1 text-[11.5px] font-medium text-accent-700">
                      <Check className="size-3.5" strokeWidth={2.5} />
                      {t('approve.acknowledged')}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => dispatch({ type: 'acknowledge', noticeId: n.id })}
                      className="h-6 shrink-0 rounded border border-ink-200 px-2 text-[11.5px] font-medium whitespace-nowrap text-ink-700 hover:bg-ink-50"
                    >
                      {t('approve.acknowledge')}
                    </button>
                  )}
                </li>
              )
            })}
          </ul>
          <p className="mt-2 text-[11.5px] text-ink-500">
            {t('approve.retainedNote')}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <Stat
            icon={<Clock className="size-3.5" />}
            label={t('approve.reviewTime')}
            value={formatElapsed(Date.now() - (state.reviewStartedAt ?? Date.now()))}
          />
          <Stat icon={<PenLine className="size-3.5" />} label={t('approve.textEdits')} value={String(textEdits)} />
          <Stat label={t('approve.inspected')} value={`${state.viewed.length}/${CLAIMS.length}`} />
        </div>

        {modified.length > 0 && (
          <div className="rounded-lg border border-edit-200 bg-edit-50 px-4 py-3">
            <div className="flex items-center gap-2 text-[12.5px] font-semibold text-edit-700">
              <CircleAlert className="size-4" />
              {t('approve.changed', { count: modified.length })}
            </div>
            <ul className="mt-1.5 space-y-0.5 text-[12px] text-edit-700">
              {modified.map((id) => (
                <li key={id}>
                  {CLAIM_BY_ID[id].label}{t('approve.labelSep')}
                  <span className="line-through opacity-70">{sourcedValue(id)}</span> →{' '}
                  <span className="font-semibold">{claimValue(state, id)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-1.5 text-[11.5px] text-edit-700/90">
              {t('approve.remainNote')}
            </p>
          </div>
        )}

        <div className="flex gap-3 rounded-lg border border-line bg-ink-50/70 px-4 py-3">
          <Landmark className="mt-0.5 size-4 shrink-0 text-ink-500" />
          <p className="text-[12.5px] leading-relaxed text-ink-700">
            <Trans i18nKey="approve.scope" components={{ b: <strong className="font-semibold" /> }} />
          </p>
        </div>

        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
            className="mt-0.5 size-4 shrink-0 accent-accent-600"
            data-autofocus={progress.complete ? '' : undefined}
          />
          <span className="text-[13px] leading-relaxed text-ink-800">
            {t('approve.confirm')}
          </span>
        </label>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line bg-ink-50/50 px-6 py-4">
        <span className="text-[12px] text-ink-500">
          {!progress.complete
            ? t('approve.remaining', { count: progress.remaining })
            : !confirmed
              ? t('approve.tick')
              : t('approve.ready')}
        </span>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button
            variant="success"
            disabled={!canApprove}
            onClick={() => {
              dispatch({ type: 'approve' })
              onClose()
            }}
          >
            <BadgeCheck className="size-4" />
            {t('approve.approveButton')}
          </Button>
        </div>
      </div>
    </Modal>
  )
}

function Stat({ icon, label, value }: { icon?: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-line px-3 py-2.5">
      <div className="flex items-center gap-1 text-[11px] text-ink-500">
        {icon}
        {label}
      </div>
      <div className="mt-1 text-[16px] font-semibold tabular text-ink-950">{value}</div>
    </div>
  )
}

export function ApprovalSuccess({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { state, dispatch } = useDemo()
  const { t } = useTranslation()
  if (state.approvedAt === null) return null
  const reviewMs = state.approvedAt - (state.reviewStartedAt ?? state.approvedAt)
  const reverify = Object.keys(state.overrides).length
  return (
    <Modal open={open} onClose={onClose} labelledBy="approved-title" width="max-w-md">
      <div className="px-7 pt-8 pb-6 text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
          className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent-50 ring-8 ring-accent-50/50"
        >
          <BadgeCheck className="size-7 text-accent-600" strokeWidth={2} />
        </motion.div>
        <h2 id="approved-title" className="mt-5 text-[19px] font-semibold text-ink-950">
          {t('approve.successTitle')}
        </h2>
        <p className="mt-1.5 text-[13.5px] text-ink-600">{t('approve.successStatus')}</p>
        <p className="mt-1 text-[12.5px] tabular text-ink-500">{formatScenarioTime(state, state.approvedAt)}</p>

        <dl className="mt-6 grid grid-cols-3 divide-x divide-line rounded-lg border border-line text-left">
          <div className="px-3 py-2.5">
            <dt className="text-[11px] text-ink-500">{t('approve.reviewTime')}</dt>
            <dd className="mt-0.5 text-[15px] font-semibold tabular text-ink-950">{formatElapsed(reviewMs)}</dd>
            <dd className="text-[10.5px] text-ink-400">{t('approve.target', { time: `${SCENARIO.reviewTargetMinutes}:00` })}</dd>
          </div>
          <div className="px-3 py-2.5">
            <dt className="text-[11px] text-ink-500">{t('approve.uncertainties')}</dt>
            <dd className="mt-0.5 text-[15px] font-semibold tabular text-ink-950">{NOTICES.length}</dd>
            <dd className="text-[10.5px] text-ink-400">{t('approve.retained')}</dd>
          </div>
          <div className="px-3 py-2.5">
            <dt className="text-[11px] text-ink-500">{t('approve.reverification')}</dt>
            <dd className="mt-0.5 text-[15px] font-semibold tabular text-ink-950">{reverify}</dd>
            <dd className="text-[10.5px] text-ink-400">{t('approve.flagged', { count: reverify })}</dd>
          </div>
        </dl>

        <p className="mt-5 text-[12.5px] leading-relaxed text-ink-500">
          {t('approve.successNote')}
        </p>
      </div>
      <div className="flex gap-2 border-t border-line bg-ink-50/50 px-6 py-4">
        <Button className="flex-1" onClick={onClose}>
          {t('approve.viewApproved')}
        </Button>
        <Button variant="primary" className="flex-1" onClick={() => dispatch({ type: 'reset' })}>
          <RotateCcw className="size-3.5" />
          {t('approve.startNew')}
        </Button>
      </div>
    </Modal>
  )
}
