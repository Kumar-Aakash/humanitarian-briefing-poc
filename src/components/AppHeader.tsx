import { Check, RotateCcw } from 'lucide-react'
import { useDemo } from '../state/demo'
import type { Stage } from '../types'
import { Brand, Button, DemoDataTag } from './ui'

const STEPS: { id: Stage; label: string }[] = [
  { id: 'intake', label: 'Crisis alert' },
  { id: 'research', label: 'Research & analysis' },
  { id: 'review', label: 'Review & approve' },
]

export function AppHeader() {
  const { state, dispatch } = useDemo()
  const current = STEPS.findIndex((s) => s.id === state.stage)
  const approved = state.approvedAt !== null

  return (
    <header className="relative z-30 flex h-14 shrink-0 items-center gap-6 border-b border-line bg-white/90 px-5 backdrop-blur">
      <Brand />

      <nav aria-label="Demo progress" className="mx-auto hidden items-center gap-1 md:flex">
        {STEPS.map((step, i) => {
          const done = i < current || (approved && i === current)
          const active = i === current && !approved
          return (
            <div key={step.id} className="flex items-center">
              {i > 0 && <div className={`mx-2 h-px w-8 ${i <= current ? 'bg-accent-400' : 'bg-line'}`} />}
              <div
                className="flex items-center gap-2 text-[13px]"
                aria-current={active ? 'step' : undefined}
              >
                <span
                  className={`flex size-5 items-center justify-center rounded-full text-[11px] font-semibold tabular transition-colors ${
                    done
                      ? 'bg-accent-500 text-white'
                      : active
                        ? 'bg-ink-900 text-white'
                        : 'border border-ink-200 bg-white text-ink-400'
                  }`}
                >
                  {done ? <Check className="size-3" strokeWidth={3} /> : i + 1}
                </span>
                <span className={active ? 'font-medium text-ink-900' : done ? 'text-ink-700' : 'text-ink-400'}>
                  {step.label}
                </span>
              </div>
            </div>
          )
        })}
      </nav>

      <div className="ml-auto flex items-center gap-3 md:ml-0">
        <DemoDataTag className="hidden lg:inline-flex" />
        {state.stage !== 'intake' && (
          <Button variant="ghost" size="sm" onClick={() => dispatch({ type: 'reset' })}>
            <RotateCcw className="size-3.5" />
            Reset demo
          </Button>
        )}
      </div>
    </header>
  )
}
