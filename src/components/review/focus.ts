import type { Dispatch } from 'react'
import type { Action } from '../../state/demo'

/** Select a claim and bring its first occurrence in the briefing into view. */
export function focusClaim(dispatch: Dispatch<Action>, claimId: string) {
  dispatch({ type: 'selectClaim', id: claimId })
  requestAnimationFrame(() => {
    const el = document.querySelector<HTMLElement>(`[data-claim="${claimId}"]`)
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  })
}

export function scrollToNotice(noticeId: string) {
  document.getElementById(`notice-${noticeId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}
