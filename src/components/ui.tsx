import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { STATUS_META } from '../lib/status'
import type { ClaimStatus } from '../types'

type Variant = 'primary' | 'secondary' | 'ghost' | 'success'
type Size = 'sm' | 'md' | 'lg'

const VARIANT: Record<Variant, string> = {
  primary:
    'bg-ink-900 text-white hover:bg-ink-800 active:bg-ink-950 disabled:bg-ink-200 disabled:text-ink-500 shadow-card',
  secondary:
    'bg-white text-ink-800 border border-line hover:border-ink-300 hover:bg-ink-50 disabled:text-ink-400 disabled:bg-white shadow-card',
  ghost: 'text-ink-600 hover:text-ink-900 hover:bg-ink-100 disabled:text-ink-300',
  success:
    'bg-accent-600 text-white hover:bg-accent-700 active:bg-accent-800 disabled:bg-ink-200 disabled:text-ink-500 shadow-card',
}

const SIZE: Record<Size, string> = {
  sm: 'h-8 px-3 text-[13px] gap-1.5 rounded-md',
  md: 'h-9 px-3.5 text-sm gap-2 rounded-md',
  lg: 'h-12 px-6 text-[15px] gap-2.5 rounded-lg',
}

export function Button({
  variant = 'secondary',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size; children: ReactNode }) {
  return (
    <button
      type="button"
      className={`inline-flex shrink-0 items-center justify-center font-medium whitespace-nowrap transition-colors disabled:cursor-not-allowed ${VARIANT[variant]} ${SIZE[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}

export function StatusBadge({
  status,
  size = 'md',
  long = false,
}: {
  status: ClaimStatus
  size?: 'sm' | 'md'
  long?: boolean
}) {
  const m = STATUS_META[status]
  const Icon = m.icon
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border font-medium whitespace-nowrap ${m.bg} ${m.border} ${m.text} ${
        size === 'sm' ? 'px-1.5 py-px text-[11px]' : 'px-2 py-0.5 text-xs'
      }`}
    >
      <Icon className={size === 'sm' ? 'size-3' : 'size-3.5'} strokeWidth={2.25} aria-hidden />
      {long ? m.label : m.short}
    </span>
  )
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`text-[11px] font-semibold tracking-[0.08em] text-ink-500 uppercase ${className}`}>
      {children}
    </div>
  )
}

export function DemoDataTag({ className = '' }: { className?: string }) {
  const { t } = useTranslation()
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-dashed border-ink-300 px-2 py-0.5 text-[11px] font-medium whitespace-nowrap text-ink-600 ${className}`}
    >
      <span className="size-1.5 rounded-full bg-ink-400" aria-hidden />
      {t('common.demoData')}
    </span>
  )
}

/** Wordmark for the concept product. */
export function Brand({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation()
  return (
    <div className="flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" className="size-7 shrink-0" aria-hidden>
        <rect width="32" height="32" rx="7" fill="#142236" />
        <path d="M9 10.5h10.5M9 15.5h14M9 20.5h8" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        <circle cx="22.5" cy="21" r="3.6" fill="none" stroke="#38a697" strokeWidth="2" />
        <path d="m25.2 23.7 2 2" stroke="#38a697" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <div className="leading-tight">
        <div className="text-[15px] font-semibold tracking-tight text-ink-950">Evidence Desk</div>
        {!compact && <div className="hidden text-[11px] whitespace-nowrap text-ink-500 lg:block">{t('brand.tagline')}</div>}
      </div>
    </div>
  )
}
