import {
  CircleCheck,
  CircleDashed,
  Clock3,
  GitCompareArrows,
  PenLine,
  type LucideIcon,
} from 'lucide-react'
import type { ClaimStatus, EvidenceRole } from '../types'

export interface StatusMeta {
  label: string
  short: string
  description: string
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
    label: 'Verified in sample dataset',
    short: 'Verified',
    description: 'The figure matches its cited source and is consistent with related evidence.',
    icon: CircleCheck,
    text: 'text-ok-700',
    bg: 'bg-ok-50',
    border: 'border-ok-200',
    dot: 'bg-ok-500',
    underline: 'decoration-ok-500/60',
    selected: 'bg-ok-100 ring-ok-500/40',
  },
  conflicting: {
    label: 'Conflicting sources',
    short: 'Conflicting',
    description: 'Credible sources report different values. The briefing shows the range.',
    icon: GitCompareArrows,
    text: 'text-warn-700',
    bg: 'bg-warn-50',
    border: 'border-warn-200',
    dot: 'bg-warn-500',
    underline: 'decoration-warn-500/70',
    selected: 'bg-warn-100 ring-warn-500/40',
  },
  outdated: {
    label: 'Outdated information',
    short: 'Outdated',
    description: 'The most recent available data is old and may not reflect current conditions.',
    icon: Clock3,
    text: 'text-warn-700',
    bg: 'bg-warn-50',
    border: 'border-warn-200',
    dot: 'bg-warn-500',
    underline: 'decoration-warn-500/70',
    selected: 'bg-warn-100 ring-warn-500/40',
  },
  insufficient: {
    label: 'Insufficient evidence',
    short: 'Missing',
    description: 'No source in the dataset reports this figure. No estimate is made.',
    icon: CircleDashed,
    text: 'text-gap-700',
    bg: 'bg-gap-50',
    border: 'border-gap-200',
    dot: 'bg-gap-500',
    underline: 'decoration-gap-500/60',
    selected: 'bg-gap-100 ring-gap-500/40',
  },
  reverify: {
    label: 'Requires re-verification',
    short: 'Re-verify',
    description: 'A reviewer changed this figure. It is no longer backed by the cited evidence.',
    icon: PenLine,
    text: 'text-edit-700',
    bg: 'bg-edit-50',
    border: 'border-edit-200',
    dot: 'bg-edit-500',
    underline: 'decoration-edit-500/70',
    selected: 'bg-edit-100 ring-edit-500/40',
  },
}

export const ROLE_LABEL: Record<EvidenceRole, string> = {
  primary: 'Primary source',
  corroborating: 'Corroborating',
  conflicting: 'Conflicting estimate',
  context: 'Context',
  gap: 'Coverage gap',
}
