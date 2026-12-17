import { Check, Languages, RotateCcw } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { LANGUAGES, currentLanguage } from '../i18n'
import { useDemo } from '../state/demo'
import type { Stage } from '../types'
import { Brand, Button, DemoDataTag } from './ui'

const STEPS: Stage[] = ['intake', 'research', 'review']

export function AppHeader() {
  const { state, dispatch } = useDemo()
  const { t } = useTranslation()
  const current = STEPS.indexOf(state.stage)
  const approved = state.approvedAt !== null

  return (
    <header className="relative z-30 flex h-14 shrink-0 items-center gap-4 border-b xl:gap-6 border-line bg-white/90 px-5 backdrop-blur">
      <Brand />

      <nav aria-label={t('steps.aria')} className="mx-auto hidden items-center gap-1 md:flex">
        {STEPS.map((step, i) => {
          const done = i < current || (approved && i === current)
          const active = i === current && !approved
          return (
            <div key={step} className="flex items-center">
              {i > 0 && <div className={`mx-2 h-px w-4 xl:w-8 ${i <= current ? 'bg-accent-400' : 'bg-line'}`} />}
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
                <span
                  className={`whitespace-nowrap ${active ? 'font-medium text-ink-900' : done ? 'text-ink-700' : 'text-ink-400'} ${
                    active ? '' : 'hidden xl:inline'
                  }`}
                >
                  {t(`steps.${step}`)}
                </span>
              </div>
            </div>
          )
        })}
      </nav>

      <div className="ml-auto flex items-center gap-3 md:ml-0">
        <span className="hidden min-[1400px]:inline-flex">
          <DemoDataTag />
        </span>
        <LanguageSwitch />
        {state.stage !== 'intake' && (
          <Button variant="ghost" size="sm" onClick={() => dispatch({ type: 'reset' })}>
            <RotateCcw className="size-3.5" />
            <span className="hidden sm:inline">{t('common.resetDemo')}</span>
          </Button>
        )}
      </div>
    </header>
  )
}

/** Compact EN / FR switch. Changing language keeps all demo progress. */
function LanguageSwitch() {
  const { t, i18n } = useTranslation()
  const active = currentLanguage()
  return (
    <div
      role="group"
      aria-label={t('language.label')}
      title={t('language.switchTo')}
      className="flex items-center gap-1 rounded-md border border-line bg-white p-0.5 shadow-card"
    >
      <Languages className="ml-1 size-3.5 text-ink-400" aria-hidden />
      {LANGUAGES.map((lng) => {
        const selected = lng === active
        return (
          <button
            key={lng}
            type="button"
            lang={lng}
            aria-pressed={selected}
            aria-label={t(`language.${lng}`)}
            title={t(`language.${lng}`)}
            onClick={() => {
              if (!selected) void i18n.changeLanguage(lng)
            }}
            className={`h-6 rounded-[5px] px-2 text-[11.5px] font-semibold tracking-wide uppercase transition-colors ${
              selected ? 'bg-ink-900 text-white' : 'text-ink-500 hover:bg-ink-100 hover:text-ink-900'
            }`}
          >
            {lng}
          </button>
        )
      })}
    </div>
  )
}
