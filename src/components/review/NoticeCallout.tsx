import { motion } from 'framer-motion'
import { Check, ScanSearch, Undo2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { NOTICE_BY_ID } from '../../data/claims'
import { formatScenarioTime } from '../../lib/time'
import { STATUS_META } from '../../lib/status'
import { useDemo } from '../../state/demo'
import { focusClaim } from './focus'

export function NoticeCallout({ id }: { id: string }) {
  const { state, dispatch } = useDemo()
  const { t } = useTranslation()
  const notice = NOTICE_BY_ID[id]
  const m = STATUS_META[notice.kind]
  const Icon = m.icon
  const ackAt = state.acknowledged[id]
  const approved = state.approvedAt !== null

  return (
    <div
      id={`notice-${id}`}
      data-notice={id}
      className={`my-5 scroll-mt-24 rounded-lg border bg-white font-sans ${m.border} overflow-hidden`}
    >
      <div className={`flex gap-3 px-4 py-3.5 ${m.bg}`}>
        <Icon className={`mt-0.5 size-[18px] shrink-0 ${m.text}`} strokeWidth={2.25} aria-hidden />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className={`text-[11px] font-semibold tracking-wide uppercase ${m.text}`}>{m.label}</span>
          </div>
          <div className="mt-1 text-[14px] font-semibold text-ink-900">{notice.title}</div>
          <p className="mt-1 text-[13.5px] leading-relaxed text-ink-700">{notice.body}</p>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-600">
            <span className="font-medium text-ink-700">{t('notice.followUp')}</span>
            {notice.recommendation}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line-soft px-4 py-2">
        <button
          type="button"
          onClick={() => focusClaim(dispatch, notice.claimIds[0])}
          className="inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[12.5px] font-medium text-ink-600 hover:bg-ink-50 hover:text-ink-900"
        >
          <ScanSearch className="size-3.5" />
          {t('notice.inspect')}
        </button>
        {ackAt ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2"
          >
            <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-accent-700">
              <span className="flex size-4 items-center justify-center rounded-full bg-accent-500 text-white">
                <Check className="size-2.5" strokeWidth={3.5} />
              </span>
              {t('notice.acknowledgedBy', { time: formatScenarioTime(state, ackAt, true) })}
            </span>
            {!approved && (
              <button
                type="button"
                onClick={() => dispatch({ type: 'unacknowledge', noticeId: id })}
                className="rounded p-1 text-ink-400 hover:bg-ink-50 hover:text-ink-700"
                aria-label={t('notice.undo')}
                title={t('notice.undo')}
              >
                <Undo2 className="size-3.5" />
              </button>
            )}
          </motion.div>
        ) : (
          <button
            type="button"
            disabled={approved}
            onClick={() => dispatch({ type: 'acknowledge', noticeId: id })}
            className="inline-flex h-7 items-center gap-1.5 rounded-md border border-ink-200 bg-white px-2.5 text-[12.5px] font-medium text-ink-800 shadow-card hover:border-ink-300 hover:bg-ink-50"
          >
            <Check className="size-3.5" />
            {t('notice.acknowledge')}
          </button>
        )}
      </div>
    </div>
  )
}
