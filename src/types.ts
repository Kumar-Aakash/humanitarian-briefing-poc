/** Evidence quality as assessed against the sample dataset. */
export type EvidenceStatus = 'verified' | 'conflicting' | 'outdated' | 'insufficient'

/** A claim can additionally require re-verification once a reviewer edits it. */
export type ClaimStatus = EvidenceStatus | 'reverify'

export type SourceKind =
  | 'UN agency'
  | 'Government'
  | 'Independent analysis'
  | 'Household survey'
  | 'Inter-agency analysis'
  | 'Member alert'

export interface Source {
  id: string
  org: string
  orgShort: string
  title: string
  kind: SourceKind
  /** ISO date (yyyy-mm-dd) */
  published: string
  coverage: string
  docRef: string
  /** Opening paragraph used in the mock source document preview. */
  summary: string
  /** Further paragraphs shown after the cited extracts in the preview. */
  continuation?: string[]
}

export interface EvidenceRecord {
  id: string
  sourceId: string
  metric: string
  value: string
  geography: string
  /** Excerpt from the source. The reported figure is wrapped in [[ ]]. */
  excerpt: string
  location: string
  /** Year the underlying data refers to, when it differs from publication. */
  dataYear?: string
  note?: string
}

export type EvidenceRole = 'primary' | 'corroborating' | 'conflicting' | 'context' | 'gap'

export interface EvidenceLink {
  id: string
  role: EvidenceRole
  /** Text inside the excerpt to highlight for this claim (defaults to the [[ ]] marker). */
  highlight?: string
}

export interface Claim {
  id: string
  /** Figure exactly as it appears in the briefing. */
  value: string
  /** Short description of what the figure measures. */
  label: string
  geography: string
  status: EvidenceStatus
  evidence: EvidenceLink[]
  /** How the briefing treats this evidence. */
  assessment: string
  /** For conflicting claims: how the briefing resolves the disagreement. */
  conflictNote?: string
  noticeId?: string
}

export type NoticeKind = 'conflicting' | 'outdated' | 'insufficient'

export interface Notice {
  id: string
  kind: NoticeKind
  title: string
  body: string
  recommendation: string
  claimIds: string[]
}

export type Inline = string | { c: string } | { b: string }

export type Block =
  | { type: 'p'; id: string; inl: Inline[] }
  | { type: 'lead'; id: string; inl: Inline[] }
  | { type: 'h3'; id: string; text: string; icon: SectorIcon }
  | { type: 'notice'; id: string }
  | { type: 'kpis' }
  | { type: 'regional-table' }
  | { type: 'timeline' }
  | { type: 'gaps' }

export type SectorIcon = 'food' | 'shelter' | 'water' | 'health' | 'protection' | 'access'

export interface Section {
  id: string
  title: string
  blocks: Block[]
}

export type Stage = 'intake' | 'research' | 'review'
