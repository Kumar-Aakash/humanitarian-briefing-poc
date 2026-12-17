import { FileText, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { EVIDENCE, EVIDENCE_BY_ID } from '../data/evidence'
import { SOURCE_BY_ID } from '../data/sources'
import { formatDate, splitExcerpt } from '../lib/format'
import { useDemo } from '../state/demo'
import { Modal } from './Modal'

/** Mock preview of a fictional source document, with the cited excerpt highlighted in context. */
export function SourcePreviewModal() {
  const { state, dispatch } = useDemo()
  const preview = state.sourcePreview
  const record = preview ? EVIDENCE_BY_ID[preview.evidenceId] : null
  const source = record ? SOURCE_BY_ID[record.sourceId] : null
  const extracts = source
    ? EVIDENCE.filter((e) => e.sourceId === source.id).sort((a, b) => a.location.localeCompare(b.location))
    : []
  const markRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!preview) return
    const id = window.setTimeout(() => markRef.current?.scrollIntoView({ block: 'center' }), 80)
    return () => window.clearTimeout(id)
  }, [preview])

  const close = () => dispatch({ type: 'closeSource' })

  return (
    <Modal open={!!record} onClose={close} labelledBy="source-title" width="max-w-3xl">
      {record && source && (
        <>
          <div className="flex items-center gap-3 border-b border-line px-5 py-3">
            <FileText className="size-4 text-ink-500" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-medium text-ink-900">Source document preview</div>
              <div className="text-[11.5px] text-ink-500">
                Fictional sample document · no external link available
              </div>
            </div>
            <span className="rounded bg-ink-50 px-1.5 py-0.5 font-mono text-[11px] text-ink-600">{source.docRef}</span>
            <button
              type="button"
              onClick={close}
              className="rounded-md p-1.5 text-ink-500 hover:bg-ink-50 hover:text-ink-900"
              aria-label="Close preview"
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
                SAMPLE DOCUMENT
              </div>
              <div className="flex items-start justify-between gap-4 border-b-2 border-ink-900 pb-4">
                <div>
                  <div className="text-[11px] font-semibold tracking-[0.12em] text-ink-500 uppercase">{source.org}</div>
                  <h2 id="source-title" className="mt-2 font-serif text-[23px] leading-snug font-semibold text-ink-950">
                    {source.title}
                  </h2>
                </div>
                <span className="shrink-0 rounded bg-ink-900 px-2 py-1 text-[11px] font-semibold text-white">
                  {source.orgShort}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[12px] text-ink-500">
                <span>Published {formatDate(source.published)}</span>
                <span>Coverage: {source.coverage}</span>
                <span>{source.kind}</span>
              </div>
              <div className="mt-3 rounded border border-dashed border-warn-200 bg-warn-50 px-3 py-1.5 text-[11.5px] text-warn-700">
                Illustrative document created for this demonstration. It is not a real publication.
              </div>

              <p className="mt-6 font-serif text-[15.5px] leading-[1.7] text-ink-800">{source.summary}</p>

              {extracts.map((e) => {
                const active = e.id === record.id
                return (
                  <div key={e.id} ref={active ? markRef : undefined} className="mt-6">
                    <div className="mb-1.5 flex items-center gap-2 text-[11px] font-medium text-ink-400">
                      <span>{e.location}</span>
                      {active && (
                        <span className="rounded bg-accent-50 px-1.5 py-px font-mono text-[10.5px] text-accent-700">
                          Cited as {e.id}
                        </span>
                      )}
                    </div>
                    <p
                      className={`font-serif text-[15.5px] leading-[1.7] ${
                        active ? '-mx-3 rounded-md bg-accent-50/70 px-3 py-2 text-ink-900 ring-1 ring-accent-200' : 'text-ink-700'
                      }`}
                    >
                      {splitExcerpt(e.excerpt, active ? preview?.highlight : undefined).map((p, i) =>
                        p.mark && active ? (
                          <mark key={i} className="rounded-sm bg-accent-200/80 px-0.5 font-semibold text-ink-950">
                            {p.text}
                          </mark>
                        ) : (
                          <span key={i}>{p.text}</span>
                        ),
                      )}
                    </p>
                  </div>
                )
              })}

              {source.continuation?.map((t) => (
                <p key={t} className="mt-6 font-serif text-[15.5px] leading-[1.7] text-ink-800">
                  {t}
                </p>
              ))}

              <p className="mt-8 border-t border-line-soft pt-4 text-[11.5px] leading-relaxed text-ink-400">
                In a production deployment this view would display the original publication, with the cited passage
                located automatically. Remaining pages omitted from this sample.
              </p>
            </div>
          </div>
        </>
      )}
    </Modal>
  )
}
