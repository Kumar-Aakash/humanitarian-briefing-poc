import {
  CircleCheck,
  CircleDashed,
  Clock3,
  GitCompareArrows,
  PenLine,
  type LucideIcon,
} from 'lucide-react'
import i18n from '../i18n'
import type { ClaimStatus, EvidenceRole } from '../types'

export interface StatusMeta {
  readonly label: string
  readonly short: string
  readonly description: string
  icon: LucideIcon
  /** Tailwind classes */
  text: string
  bg: string
  border: string
  dot: string
  underline: string
  selected: string
}

export const STATUS_META: Record<ClaimStatus, StatusMeta> = {
  verified: {
    get label() {
      return i18n.t('status.verified.label')
    },
    get short() {
      return i18n.t('status.verified.short')
    },
    get description() {
      return i18n.t('status.verified.description')
    },
    icon: CircleCheck,
    text: 'text-ok-700',
    bg: 'bg-ok-50',
    border: 'border-ok-200',
    dot: 'bg-ok-500',
    underline: 'decoration-ok-500/60',
    selected: 'bg-ok-100 ring-ok-500/40',
  },
  conflicting: {
    get label() {
      return i18n.t('status.conflicting.label')
    },
    get short() {
      return i18n.t('status.conflicting.short')
    },
    get description() {
      return i18n.t('status.conflicting.description')
    },
    icon: GitCompareArrows,
    text: 'text-warn-700',
    bg: 'bg-warn-50',
    border: 'border-warn-200',
    dot: 'bg-warn-500',
    underline: 'decoration-warn-500/70',
    selected: 'bg-warn-100 ring-warn-500/40',
  },
  outdated: {
    get label() {
      return i18n.t('status.outdated.label')
    },
    get short() {
      return i18n.t('status.outdated.short')
    },
    get description() {
      return i18n.t('status.outdated.description')
    },
    icon: Clock3,
    text: 'text-warn-700',
    bg: 'bg-warn-50',
    border: 'border-warn-200',
    dot: 'bg-warn-500',
    underline: 'decoration-warn-500/70',
    selected: 'bg-warn-100 ring-warn-500/40',
  },
  insufficient: {
    get label() {
      return i18n.t('status.insufficient.label')
    },
    get short() {
      return i18n.t('status.insufficient.short')
    },
    get description() {
      return i18n.t('status.insufficient.description')
    },
    icon: CircleDashed,
    text: 'text-gap-700',
    bg: 'bg-gap-50',
    border: 'border-gap-200',
    dot: 'bg-gap-500',
    underline: 'decoration-gap-500/60',
    selected: 'bg-gap-100 ring-gap-500/40',
  },
  reverify: {
    get label() {
      return i18n.t('status.reverify.label')
    },
    get short() {
      return i18n.t('status.reverify.short')
    },
    get description() {
      return i18n.t('status.reverify.description')
    },
    icon: PenLine,
    text: 'text-edit-700',
    bg: 'bg-edit-50',
    border: 'border-edit-200',
    dot: 'bg-edit-500',
    underline: 'decoration-edit-500/70',
    selected: 'bg-edit-100 ring-edit-500/40',
  },
}

/** Label for an evidence record's role, in the active language. */
export function roleLabel(role: EvidenceRole | 'primaryOutdated'): string {
  return i18n.t(`roles.${role}`)
}
