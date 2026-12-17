import { SCENARIO } from '../data/scenario'
import { formatClock, formatDay } from '../i18n/locale'
import type { DemoState } from '../state/demo'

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
  if (timeOnlyFormat) return `${formatClock(ms)} UTC`
  return `${formatDay(ms)} · ${formatClock(ms)} UTC`
}
