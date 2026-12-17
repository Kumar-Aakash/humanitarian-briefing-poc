import { FileText, Languages, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { EVIDENCE, EVIDENCE_BY_ID } from '../data/evidence'
import { SOURCE_BY_ID } from '../data/sources'
import { currentLanguage } from '../i18n'
import { excerptText, isBilingualSource, sourceText } from '../i18n/sourceText'
import { formatDate, splitExcerpt } from '../lib/format'
import { useDemo } from '../state/demo'
import { Modal } from './Modal'

/** Mock preview of a fictional source document, with the cited excerpt highlighted in context. */
export function SourcePreviewModal() {
  const { state, dispatch } = useDemo()
  const { t } = useTranslation()
  const preview = state.sourcePreview
  const record = preview ? EVIDENCE_BY_ID[preview.evidenceId] : null
  const source = record ? SOURCE_BY_ID[record.sourceId] : null
  const extracts = source
    ? EVIDENCE.filter((e) => e.sourceId === source.id).sort((a, b) => a.id.localeCompare(b.id))
    : []
  const text = source ? sourceText(source) : null
  const translated = !!source && currentLanguage() !== 'en' && !isBilingualSource(source.id)
  const alertVersion = !!source && currentLanguage() !== 'en' && isBilingualSource(source.id)
  const markRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!preview) return
    const id = window.setTimeout(() => markRef.current?.scrollIntoView({ block: 'center' }), 80)
    return () => window.clearTimeout(id)
  }, [preview])

  const close = () => dispatch({ type: 'closeSource' })

  return (
    <Modal open={!!record} onClose={close} labelledBy="source-title" width="max-w-3xl">
      {record && source && text && (
        <>
          <div className="flex items-center gap-3 border-b border-line px-5 py-3">
            <FileText className="size-4 text-ink-500" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-medium text-ink-900">{t('source.header')}</div>
              <div className="text-[11.5px] text-ink-500">{t('source.sub')}</div>
            </div>
            <span className="rounded bg-ink-50 px-1.5 py-0.5 font-mono text-[11px] text-ink-600">{source.docRef}</span>
            <button
              type="button"
              onClick={close}
              className="rounded-md p-1.5 text-ink-500 hover:bg-ink-50 hover:text-ink-900"
              aria-label={t('source.closePreview')}
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="scroll-thin flex-1 overflow-y-auto bg-canvas px-4 py-6 sm:px-8">
            <div className="relative mx-auto max-w-[640px] overflow-hidden rounded-[4px] border border-line bg-white px-9 py-10 shadow-paper">
              <div
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-[24deg] text-[56px] font-bold tracking-widest whitespace-nowrap text-ink-900/[0.035] select-none"
                aria-hidden
              >
                {t('source.watermark')}
              </div>
              <div className="flex items-start justify-between gap-4 border-b-2 border-ink-900 pb-4">
                <div>
                  <div className="text-[11px] font-semibold tracking-[0.12em] text-ink-500 uppercase">{text.org}</div>
                  <h2
                    id="source-title"
                    lang={translated ? 'en' : undefined}
                    className="mt-2 font-serif text-[23px] leading-snug font-semibold text-ink-950"
                  >
                    {text.title}
                  </h2>
                  {text.titleTranslation && (
                    <p className="mt-1 font-serif text-[15px] leading-snug text-ink-500 italic">
                      <span className="sr-only">
                        {t('evidence.translatedTitle')}
                        {t('approve.labelSep')}
                      </span>
                      {text.titleTranslation}
                    </p>
                  )}
                </div>
                <span className="shrink-0 rounded bg-ink-900 px-2 py-1 text-[11px] font-semibold text-white">
                  {text.orgShort}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[12px] text-ink-500">
                <span>{t('source.published', { date: formatDate(source.published) })}</span>
                <span>{t('source.coverage', { coverage: source.coverage })}</span>
                <span>{source.kind}</span>
              </div>
              <div className="mt-3 rounded border border-dashed border-warn-200 bg-warn-50 px-3 py-1.5 text-[11.5px] text-warn-700">
                {t('source.fictional')}
              </div>
              {(translated || alertVersion) && (
                <div className="mt-2 flex items-start gap-2 rounded border border-line bg-ink-50 px-3 py-1.5 text-[11.5px] text-ink-600">
                  <Languages className="mt-px size-3.5 shrink-0 text-ink-400" />
                  {translated ? t('source.originalBanner') : t('source.alertVersion')}
                </div>
              )}

              <div lang={translated ? 'en' : undefined}>
                <p className="mt-6 font-serif text-[15.5px] leading-[1.7] text-ink-800">{text.summary}</p>
                {text.summaryTranslation && <Translation label={t('source.summaryTranslation')} body={text.summaryTranslation} />}

              {extracts.map((e) => {
                const active = e.id === record.id
                const quote = excerptText(e, source.id, active ? preview?.highlight : undefined)
                return (
                  <div key={e.id} ref={active ? markRef : undefined} className="mt-6">
                    <div className="mb-1.5 flex items-center gap-2 text-[11px] font-medium text-ink-400">
                      <span>{e.location}</span>
                      {active && (
                        <span className="rounded bg-accent-50 px-1.5 py-px font-mono text-[10.5px] text-accent-700">
                          {t('source.cited', { id: e.id })}
                        </span>
                      )}
                    </div>
                    <p
                      className={`font-serif text-[15.5px] leading-[1.7] ${
                        active ? '-mx-3 rounded-md bg-accent-50/70 px-3 py-2 text-ink-900 ring-1 ring-accent-200' : 'text-ink-700'
                      }`}
                    >
                      {splitExcerpt(quote.excerpt, quote.highlight).map((p, i) =>
                        p.mark && active ? (
                          <mark key={i} className="rounded-sm bg-accent-200/80 px-0.5 font-semibold text-ink-950">
                            {p.text}
                          </mark>
                        ) : (
                          <span key={i}>{p.text}</span>
                        ),
                      )}
                    </p>
                    {quote.translation && (
                      <Translation
                        label={t('evidence.translation')}
                        body={quote.translation.excerpt.replace(/\[\[|\]\]/g, '')}
                      />
                    )}
                  </div>
                )
              })}

              {text.continuation.map((para) => (
                <p key={para} className="mt-6 font-serif text-[15.5px] leading-[1.7] text-ink-800">
                  {para}
                </p>
              ))}
              </div>

              <p className="mt-8 border-t border-line-soft pt-4 text-[11.5px] leading-relaxed text-ink-400">
                {t('source.production')}
              </p>
            </div>
          </div>
        </>
      )}
    </Modal>
  )
}

/** An unofficial translation shown beneath original-language text. */
function Translation({ label, body }: { label: string; body: string }) {
  return (
    <div lang="fr" className="mt-2 rounded-md border border-dashed border-ink-200 bg-ink-50/60 px-3 py-2">
      <div className="text-[10.5px] font-semibold tracking-wide text-ink-500 uppercase">{label}</div>
      <p className="mt-0.5 font-serif text-[13.5px] leading-relaxed text-ink-600">{body}</p>
    </div>
  )
}
