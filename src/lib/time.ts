import { SCENARIO } from '../data/scenario'
import type { DemoState } from '../state/demo'

const timeOnly = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'UTC',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})

/**
 * Map a real timestamp onto the fixed scenario timeline: the review starts when the
 * briefing is generated, so actions are stamped generation time + real elapsed time.
 */
export function scenarioMs(state: DemoState, realMs: number): number {
  const start = state.reviewStartedAt ?? realMs
  return SCENARIO.briefingGenerated + (realMs - start)
}

export function formatScenarioTime(state: DemoState, realMs: number, timeOnlyFormat = false): string {
  const ms = scenarioMs(state, realMs)
  if (timeOnlyFormat) return `${timeOnly.format(ms)} UTC`
  const d = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(ms)
  return `${d} · ${timeOnly.format(ms)} UTC`
}
