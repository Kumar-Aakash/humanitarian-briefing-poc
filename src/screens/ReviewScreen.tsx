import { AnimatePresence, motion } from 'framer-motion'
import { BadgeCheck, Clock, PenLine, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SECTIONS } from '../data/briefing'
import { SCENARIO } from '../data/scenario'
import { formatElapsed } from '../lib/format'
import { reviewProgress, useDemo } from '../state/demo'
import { BriefingDocument } from '../components/review/BriefingDocument'
import { EvidencePanel } from '../components/review/EvidencePanel'
import { SectionNav } from '../components/review/SectionNav'
import { ApprovalSuccess, ApproveDialog } from '../components/review/ApproveDialog'
import { Button } from '../components/ui'

export function ReviewScreen() {
  const { state, dispatch } = useDemo()
  const { t } = useTranslation()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(SECTIONS[0].id)
  const [approveOpen, setApproveOpen] = useState(false)
  const [successOpen, setSuccessOpen] = useState(false)

  // Scroll spy
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const onScroll = () => {
      const top = el.getBoundingClientRect().top
      let current = SECTIONS[0].id
      for (const s of SECTIONS) {
        const sec = document.getElementById(`sec-${s.id}`)
        if (sec && sec.getBoundingClientRect().top - top <= 140) current = s.id
      }
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 4) current = SECTIONS[SECTIONS.length - 1].id
      setActive(current)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const navigate = useCallback((id: string) => {
    const el = scrollRef.current
    const sec = document.getElementById(`sec-${id}`)
    if (!el || !sec) return
    const offset = sec.getBoundingClientRect().top - el.getBoundingClientRect().top + el.scrollTop - 8
    el.scrollTo({ top: offset, behavior: 'smooth' })
  }, [])

  // Escape clears the selected figure
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !state.sourcePreview && !approveOpen && !successOpen) {
        dispatch({ type: 'selectClaim', id: null })
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [dispatch, state.sourcePreview, approveOpen, successOpen])

  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const panelOpen = state.selectedClaimId !== null
  const openSuccess = useCallback(() => setSuccessOpen(true), [])

  return (
    <div className="flex h-full flex-col">
      <ReviewToolbar
        onApprove={() => setApproveOpen(true)}
        onShowSuccess={() => setSuccessOpen(true)}
      />
      <div className="flex min-h-0 flex-1">
        <aside
          className="scroll-thin hidden w-[248px] shrink-0 overflow-y-auto border-r border-line bg-white/70 xl:block 2xl:w-[272px]"
          aria-label={t('review.navAria')}
        >
          <SectionNav active={active} onNavigate={navigate} />
        </aside>

        <main
          ref={scrollRef}
          className="scroll-thin relative min-w-0 flex-1 overflow-y-auto px-4 sm:px-6 xl:px-8"
          id="briefing-scroll"
        >
          <BriefingDocument />
        </main>

        {/* Desktop evidence panel */}
        {isDesktop && (
          <aside
            className="w-[392px] shrink-0 border-l border-line bg-white 2xl:w-[440px]"
            aria-label={t('review.panelAria')}
          >
            <EvidencePanel />
          </aside>
        )}

        {/* Compact screens: evidence drawer */}
        <AnimatePresence>
          {panelOpen && !isDesktop && (
            <motion.aside
              className="fixed inset-y-0 right-0 z-40 w-full max-w-[420px] border-l border-line bg-white shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              aria-label={t('review.panelAria')}
            >
              <EvidencePanel />
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      <ApproveDialog
        open={approveOpen}
        onClose={() => setApproveOpen(false)}
      />
      <ApprovalWatcher onApproved={openSuccess} />
      <ApprovalSuccess open={successOpen} onClose={() => setSuccessOpen(false)} />
    </div>
  )
}

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setMatches(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [query])
  return matches
}

/** Opens the success confirmation the moment approval is recorded. */
function ApprovalWatcher({ onApproved }: { onApproved: () => void }) {
  const { state } = useDemo()
  const prev = useRef(state.approvedAt)
  useEffect(() => {
    if (prev.current === null && state.approvedAt !== null) onApproved()
    prev.current = state.approvedAt
  }, [state.approvedAt, onApproved])
  return null
}

function ReviewToolbar({ onApprove, onShowSuccess }: { onApprove: () => void; onShowSuccess: () => void }) {
  const { state, dispatch } = useDemo()
  const { t } = useTranslation()
  const progress = reviewProgress(state)
  const approved = state.approvedAt !== null
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (approved) return
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [approved])

  const elapsed = (state.approvedAt ?? now) - (state.reviewStartedAt ?? now)
  const targetMs = SCENARIO.reviewTargetMinutes * 60_000
  const pct = Math.min(100, (elapsed / targetMs) * 100)

  return (
    <div className="flex h-[52px] shrink-0 items-center gap-4 border-b border-line bg-white px-4 sm:px-5">
      <div className="flex min-w-0 items-center gap-3">
        <AnimatePresence mode="wait" initial={false}>
          {approved ? (
            <motion.button
              key="approved"
              type="button"
              onClick={onShowSuccess}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent-600 px-2.5 py-1 text-[12px] font-semibold text-white hover:bg-accent-700"
            >
              <BadgeCheck className="size-3.5" />
              {t('review.approvedBadge')}
            </motion.button>
          ) : (
            <motion.span
              key="draft"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink-200 bg-ink-50 px-2.5 py-1 text-[12px] font-semibold text-ink-700"
            >
              <span className="size-1.5 rounded-full bg-ink-500" />
              {t('review.draftBadge')}
            </motion.span>
          )}
        </AnimatePresence>
        <span className="hidden truncate text-[13px] text-ink-500 md:inline">
          {t('review.noteLabel')}
        </span>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <div className="hidden items-center gap-2.5 xl:flex" title={t('review.timerTitle', { minutes: SCENARIO.reviewTargetMinutes })}>
          <Clock className="size-3.5 text-ink-400" />
          <div className="w-24">
            <div className="flex justify-between text-[11px] text-ink-500 tabular">
              <span className="font-medium text-ink-800">{formatElapsed(elapsed)}</span>
              <span>/ {SCENARIO.reviewTargetMinutes}:00</span>
            </div>
            <div className="mt-1 h-1 overflow-hidden rounded-full bg-ink-100">
              <div className="h-full rounded-full bg-ink-500" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>

        <div className="hidden h-6 w-px bg-line xl:block" />

        {!approved && (
          <Button
            variant={state.editMode ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => dispatch({ type: 'toggleEdit' })}
            aria-pressed={state.editMode}
            className={state.editMode ? '!bg-edit-600 hover:!bg-edit-700' : ''}
          >
            {state.editMode ? <X className="size-3.5" /> : <PenLine className="size-3.5" />}
            {state.editMode ? t('review.doneEditing') : t('review.editContent')}
          </Button>
        )}

        {!approved && (
          <div className="flex items-center gap-2.5">
            <span className="hidden text-[12px] whitespace-nowrap tabular text-ink-500 xl:inline">
              {t('review.ackCount', { done: progress.done, total: progress.total })}
            </span>
            <Button variant="success" size="sm" onClick={onApprove}>
              <BadgeCheck className="size-3.5" />
              {t('review.approve')}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
