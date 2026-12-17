import { useTranslation } from 'react-i18next'
import { CLAIM_BY_ID } from '../../data/claims'
import { CLAIM_ORDER } from '../../data/briefing'
import { STATUS_META } from '../../lib/status'
import { claimStatus, claimValue, useDemo } from '../../state/demo'

type Variant = 'inline' | 'kpi' | 'table'

/** A clickable, evidence-linked figure in the briefing note. */
export function Figure({
  id,
  variant = 'inline',
  prefix = '',
  display,
}: {
  id: string
  variant?: Variant
  prefix?: string
  /** Alternative presentation of the sourced value (e.g. "3" for "three"). */
  display?: string
}) {
  const { state, dispatch } = useDemo()
  const { t } = useTranslation()
  const claim = CLAIM_BY_ID[id]
  const status = claimStatus(state, id)
  const m = STATUS_META[status]
  const value = state.overrides[id] ? claimValue(state, id) : (display ?? claimValue(state, id))
  const n = CLAIM_ORDER.indexOf(id) + 1
  const selected = state.selectedClaimId === id
  const Icon = m.icon
  const missing = claim.status === 'insufficient' && !state.overrides[id]

  const base =
    'group/fig relative rounded-[3px] text-left transition-[background-color,box-shadow] duration-150 focus-visible:outline-2'
  const tone = selected ? `ring-2 ${m.selected}` : 'hover:bg-ink-100/80'

  const sizes: Record<Variant, string> = {
    inline: `-mx-[2px] px-[2px] font-sans text-[0.94em] font-semibold whitespace-nowrap underline decoration-[1.5px] underline-offset-[4px] ${m.underline} ${
      missing ? 'font-medium italic text-gap-700' : 'text-ink-950'
    }`,
    table: `-mx-1 px-1 py-0.5 font-semibold whitespace-nowrap tabular underline decoration-[1.5px] underline-offset-[4px] ${m.underline} ${
      missing ? 'font-medium italic text-gap-700' : 'text-ink-950'
    }`,
    kpi: `-mx-1 px-1 text-[26px] leading-tight font-semibold tracking-tight tabular text-ink-950 underline decoration-2 underline-offset-[6px] ${m.underline}`,
  }

  return (
    <button
      type="button"
      data-claim={id}
      onClick={() => dispatch({ type: 'selectClaim', id })}
      aria-pressed={selected}
      aria-label={t('figure.aria', { value: `${prefix}${value}`, label: claim.label, status: m.label })}
      className={`${base} ${tone} ${sizes[variant]}`}
    >
      {prefix}
      {value}
      {status !== 'verified' && (
        <Icon
          className={`ml-0.5 inline-block align-[-0.12em] ${m.text} ${variant === 'kpi' ? 'size-4' : 'size-[0.8em]'}`}
          strokeWidth={2.5}
          aria-hidden
        />
      )}
      <sup
        className={`ml-[1px] font-mono text-[9.5px] font-medium not-italic no-underline ${
          selected ? m.text : 'text-ink-400 group-hover/fig:text-ink-600'
        } ${variant === 'kpi' ? 'text-[10px]' : ''}`}
        aria-hidden
      >
        {n}
      </sup>
    </button>
  )
}
