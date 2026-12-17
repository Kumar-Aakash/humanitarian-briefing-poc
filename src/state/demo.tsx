import { createContext, useContext, useMemo, useReducer, type Dispatch, type ReactNode } from 'react'
import { CLAIM_BY_ID, NOTICES } from '../data/claims'
import { displayFigure, sameFigure } from '../i18n/locale'
import type { ClaimStatus, Stage } from '../types'

export interface UploadedFile {
  name: string
  size: number
}

export interface DemoState {
  stage: Stage
  /** Increments on reset so screens remount cleanly. */
  runId: number
  alertLoaded: boolean
  uploadedFile: UploadedFile | null
  selectedClaimId: string | null
  /** Claims the reviewer has inspected in the Glass Box. */
  viewed: string[]
  /** noticeId → real time (ms) the notice was acknowledged */
  acknowledged: Record<string, number>
  /** claimId → reviewer-entered value */
  overrides: Record<string, string>
  /** text segment key (`lang:blockId.segment`) → edited text. Kept per language. */
  textEdits: Record<string, string>
  editMode: boolean
  reviewStartedAt: number | null
  approvedAt: number | null
  sourcePreview: { evidenceId: string; highlight?: string } | null
}

const initialState: DemoState = {
  stage: 'intake',
  runId: 0,
  alertLoaded: false,
  uploadedFile: null,
  selectedClaimId: null,
  viewed: [],
  acknowledged: {},
  overrides: {},
  textEdits: {},
  editMode: false,
  reviewStartedAt: null,
  approvedAt: null,
  sourcePreview: null,
}

export type Action =
  | { type: 'loadSample' }
  | { type: 'uploadFile'; file: UploadedFile }
  | { type: 'clearAlert' }
  | { type: 'startResearch' }
  | { type: 'researchComplete' }
  | { type: 'selectClaim'; id: string | null }
  | { type: 'acknowledge'; noticeId: string }
  | { type: 'unacknowledge'; noticeId: string }
  | { type: 'overrideFigure'; claimId: string; value: string }
  | { type: 'revertFigure'; claimId: string }
  | { type: 'editText'; key: string; value: string; original: string }
  | { type: 'toggleEdit' }
  | { type: 'approve' }
  | { type: 'openSource'; evidenceId: string; highlight?: string }
  | { type: 'closeSource' }
  | { type: 'reset' }

function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case 'loadSample':
      return { ...state, alertLoaded: true, uploadedFile: null }
    case 'uploadFile':
      return { ...state, alertLoaded: true, uploadedFile: action.file }
    case 'clearAlert':
      return { ...state, alertLoaded: false, uploadedFile: null }
    case 'startResearch':
      return { ...state, stage: 'research' }
    case 'researchComplete':
      return { ...state, stage: 'review', reviewStartedAt: Date.now() }
    case 'selectClaim': {
      const viewed =
        action.id && !state.viewed.includes(action.id) ? [...state.viewed, action.id] : state.viewed
      return { ...state, selectedClaimId: action.id, viewed }
    }
    case 'acknowledge':
      if (state.approvedAt) return state
      return { ...state, acknowledged: { ...state.acknowledged, [action.noticeId]: Date.now() } }
    case 'unacknowledge': {
      if (state.approvedAt) return state
      const { [action.noticeId]: _removed, ...rest } = state.acknowledged
      return { ...state, acknowledged: rest }
    }
    case 'overrideFigure': {
      if (state.approvedAt) return state
      const original = CLAIM_BY_ID[action.claimId]?.value
      const value = action.value.trim()
      const overrides = { ...state.overrides }
      if (!value || (original !== undefined && sameFigure(value, original))) delete overrides[action.claimId]
      else overrides[action.claimId] = value
      return { ...state, overrides }
    }
    case 'revertFigure': {
      const { [action.claimId]: _removed, ...rest } = state.overrides
      return { ...state, overrides: rest }
    }
    case 'editText': {
      if (state.approvedAt) return state
      const textEdits = { ...state.textEdits }
      if (action.value === action.original) delete textEdits[action.key]
      else textEdits[action.key] = action.value
      return { ...state, textEdits }
    }
    case 'toggleEdit':
      if (state.approvedAt) return state
      return { ...state, editMode: !state.editMode }
    case 'approve':
      return { ...state, approvedAt: Date.now(), editMode: false }
    case 'openSource':
      return { ...state, sourcePreview: { evidenceId: action.evidenceId, highlight: action.highlight } }
    case 'closeSource':
      return { ...state, sourcePreview: null }
    case 'reset':
      return { ...initialState, runId: state.runId + 1 }
  }
}

interface DemoContextValue {
  state: DemoState
  dispatch: Dispatch<Action>
}

const DemoContext = createContext<DemoContextValue | null>(null)

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  const value = useMemo(() => ({ state, dispatch }), [state])
  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>
}

export function useDemo() {
  const ctx = useContext(DemoContext)
  if (!ctx) throw new Error('useDemo must be used inside DemoProvider')
  return ctx
}

/** Effective status of a claim, accounting for reviewer edits. */
export function claimStatus(state: DemoState, claimId: string): ClaimStatus {
  if (state.overrides[claimId]) return 'reverify'
  return CLAIM_BY_ID[claimId]?.status ?? 'insufficient'
}

/** The figure as displayed in the active language (reviewer value if one was entered). */
export function claimValue(state: DemoState, claimId: string): string {
  const override = state.overrides[claimId]
  if (override) return displayFigure(override)
  return sourcedValue(claimId)
}

/** The sourced figure, formatted for the active language. */
export function sourcedValue(claimId: string): string {
  const claim = CLAIM_BY_ID[claimId]
  return claim ? displayFigure(claim.value, `claims.${claimId}.value`) : '—'
}

export function reviewProgress(state: DemoState) {
  const total = NOTICES.length
  const done = NOTICES.filter((n) => state.acknowledged[n.id]).length
  return { total, done, remaining: total - done, complete: done === total }
}
