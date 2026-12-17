import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  CircleCheck,
  FileText,
  FileUp,
  Info,
  Layers,
  ScanSearch,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react'
import { useRef, useState, type DragEvent, type ReactNode } from 'react'
import { ALERT, SCENARIO } from '../data/scenario'
import { formatDateTime } from '../lib/format'
import { useDemo } from '../state/demo'
import { Button, Eyebrow } from '../components/ui'

const PRINCIPLES = [
  {
    icon: ScanSearch,
    title: 'AI researches and drafts',
    text: 'Evidence is gathered from trusted humanitarian sources and compiled into a structured briefing note within two hours.',
  },
  {
    icon: Layers,
    title: 'Every figure is traceable',
    text: 'The Glass Box shows the source, date and excerpt behind each number — including where sources conflict or data is missing.',
  },
  {
    icon: UserCheck,
    title: 'People stay in control',
    text: 'A reviewer edits, acknowledges uncertainties and approves in around 15 minutes. The AI never makes funding decisions.',
  },
]

export function IntakeScreen() {
  const { state } = useDemo()
  return (
    <div className="scroll-thin h-full overflow-y-auto">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 px-6 py-8 lg:grid-cols-12 lg:gap-14 lg:px-10 xl:py-12">
        <motion.section
          className="lg:col-span-5 lg:pt-4"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <Eyebrow className="text-accent-600">Concept demonstration · Start Fund briefing preparation</Eyebrow>
          <h1 className="mt-4 font-serif text-[40px] leading-[1.08] font-semibold tracking-[-0.015em] text-ink-950 xl:text-[48px]">
            From Crisis Alert to Actionable Evidence
          </h1>
          <p className="mt-5 max-w-[30rem] text-[17px] leading-relaxed text-ink-600">
            Transform humanitarian crisis alerts into transparent, evidence-based briefing notes for faster,
            informed decision-making.
          </p>

          <ol className="mt-8 space-y-5">
            {PRINCIPLES.map((p, i) => (
              <li key={p.title} className="flex gap-4">
                <div className="relative flex flex-col items-center">
                  <span className="flex size-9 items-center justify-center rounded-lg border border-line bg-white text-accent-600 shadow-card">
                    <p.icon className="size-[18px]" strokeWidth={1.75} />
                  </span>
                  {i < PRINCIPLES.length - 1 && <span className="mt-2 w-px flex-1 bg-line" />}
                </div>
                <div className="pb-1">
                  <div className="text-[15px] font-semibold text-ink-900">{p.title}</div>
                  <p className="mt-1 max-w-[27rem] text-sm leading-relaxed text-ink-600">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex max-w-[30rem] items-start gap-2.5 rounded-lg border border-line bg-white/60 px-3.5 py-3 text-[12.5px] leading-relaxed text-ink-500">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-ink-400" />
            <span>
              Proof of concept prepared for Start Network. Not an official or endorsed Start Network product. All
              reports, organisations' documents and figures shown are fictional and illustrative.
            </span>
          </div>
        </motion.section>

        <motion.section
          className="lg:col-span-7"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="overflow-hidden rounded-xl border border-line bg-white shadow-raised">
            <div className="flex items-center justify-between border-b border-line-soft px-6 py-4">
              <div>
                <h2 className="text-[15px] font-semibold text-ink-900">Submit a crisis alert</h2>
                <p className="mt-0.5 text-[13px] text-ink-500">
                  Upload the member agency's alert to begin evidence research.
                </p>
              </div>
              <span className="rounded-full bg-ink-50 px-2.5 py-1 text-[11px] font-medium text-ink-500">
                Step 1 of 3
              </span>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              {state.alertLoaded ? (
                <motion.div
                  key="summary"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <AlertSummary />
                </motion.div>
              ) : (
                <motion.div
                  key="upload"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <UploadOptions />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>
      </div>
    </div>
  )
}

function UploadOptions() {
  const { dispatch } = useDemo()
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const accept = (file: File | undefined) => {
    if (!file) return
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
    if (!isPdf) {
      setError('Please choose a PDF document.')
      return
    }
    setError(null)
    dispatch({ type: 'uploadFile', file: { name: file.name, size: file.size } })
  }

  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setDragging(false)
    accept(e.dataTransfer.files[0])
  }

  return (
    <div className="p-6">
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`flex flex-col items-center rounded-lg border-[1.5px] border-dashed px-6 py-9 text-center transition-colors ${
          dragging ? 'border-accent-400 bg-accent-50' : 'border-ink-200 bg-ink-50/50 hover:border-ink-300'
        }`}
      >
        <span className="flex size-11 items-center justify-center rounded-full border border-line bg-white text-ink-500 shadow-card">
          <FileUp className="size-5" strokeWidth={1.75} />
        </span>
        <div className="mt-4 text-[15px] font-medium text-ink-900">Drag and drop the crisis alert PDF</div>
        <div className="mt-1 text-[13px] text-ink-500">PDF only · up to 20 MB</div>
        <Button className="mt-4" size="sm" onClick={() => inputRef.current?.click()}>
          Browse files
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="sr-only"
          tabIndex={-1}
          aria-label="Choose a crisis alert PDF"
          onChange={(e) => accept(e.target.files?.[0])}
        />
        {error && (
          <p role="alert" className="mt-3 text-[13px] font-medium text-warn-700">
            {error}
          </p>
        )}
      </div>

      <div className="my-5 flex items-center gap-3 text-[11px] font-medium tracking-wider text-ink-400 uppercase">
        <span className="h-px flex-1 bg-line" />
        or use the prepared scenario
        <span className="h-px flex-1 bg-line" />
      </div>

      <div className="flex flex-col gap-4 rounded-lg border border-accent-200 bg-accent-50/60 p-4 sm:flex-row sm:items-center">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white text-accent-600 shadow-card">
          <FileText className="size-5" strokeWidth={1.75} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-[15px] font-semibold text-ink-900">Philippines severe typhoon — sample alert</div>
          <div className="mt-0.5 text-[13px] text-ink-600">
            Eastern Visayas, Bicol and Central Luzon · Illustrative demonstration data
          </div>
        </div>
        <Button variant="success" onClick={() => dispatch({ type: 'loadSample' })}>
          Try Sample Crisis Alert
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  )
}

function AlertSummary() {
  const { state, dispatch } = useDemo()
  const file = state.uploadedFile
  const fileName = file?.name ?? ALERT.fileName
  const fileSize = file ? `${Math.max(1, Math.round(file.size / 1024))} KB` : ALERT.fileSize

  const fields: { label: string; value: ReactNode }[] = [
    {
      label: 'Crisis type',
      value: (
        <span>
          {ALERT.crisisType} <span className="text-ink-500">· {ALERT.secondaryHazards.toLowerCase()}</span>
        </span>
      ),
    },
    {
      label: 'Country',
      value: (
        <span className="inline-flex items-center gap-2">
          <PhFlag />
          {ALERT.country}
          <span className="rounded border border-line px-1 font-mono text-[11px] text-ink-500">{ALERT.countryCode}</span>
        </span>
      ),
    },
    {
      label: 'Severity',
      value: (
        <span className="inline-flex items-center gap-1.5 rounded border border-warn-200 bg-warn-50 px-1.5 py-0.5 text-[12.5px] font-semibold text-warn-700">
          {ALERT.severity}
        </span>
      ),
    },
    {
      label: 'Affected regions',
      value: (
        <div className="flex flex-wrap gap-1.5">
          {ALERT.regions.map((r) => (
            <span key={r} className="rounded border border-line bg-ink-50 px-1.5 py-0.5 text-[12.5px] text-ink-800">
              {r}
            </span>
          ))}
        </div>
      ),
    },
    {
      label: 'Estimated affected',
      value: (
        <span>
          <span className="text-[17px] font-semibold tabular text-ink-950">{ALERT.affected}</span>{' '}
          <span className="text-ink-500">people · </span>
          <span className="font-semibold tabular text-ink-900">{ALERT.displaced}</span>{' '}
          <span className="text-ink-500">displaced (as stated in alert)</span>
        </span>
      ),
    },
    {
      label: 'Immediate needs',
      value: (
        <div className="flex flex-wrap gap-1.5">
          {ALERT.needs.map((n) => (
            <span key={n} className="rounded bg-accent-50 px-1.5 py-0.5 text-[12.5px] font-medium text-accent-700">
              {n}
            </span>
          ))}
        </div>
      ),
    },
    {
      label: 'Submitted by',
      value: (
        <span>
          {ALERT.submittedBy} <span className="text-ink-400">({ALERT.submittedByNote})</span>
        </span>
      ),
    },
    {
      label: 'Alert date',
      value: (
        <span className="tabular">
          {ALERT.alertDate} <span className="text-ink-400">· received {formatDateTime(SCENARIO.alertReceived)}</span>
        </span>
      ),
    },
  ]

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 rounded-lg border border-line bg-white px-3.5 py-3">
        <span className="flex h-10 w-8 shrink-0 items-end justify-center rounded-[3px] bg-[#c2423b] pb-1 text-[8px] font-bold tracking-wide text-white">
          PDF
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-medium text-ink-900">{fileName}</div>
          <div className="mt-0.5 flex items-center gap-2 text-[12px] text-ink-500">
            <span className="tabular">{fileSize}</span>
            <span aria-hidden>·</span>
            <span className="inline-flex items-center gap-1 text-ok-600">
              <CircleCheck className="size-3.5" /> Key information extracted
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => dispatch({ type: 'clearAlert' })}
          className="rounded-md p-1.5 text-ink-400 hover:bg-ink-50 hover:text-ink-700"
          aria-label="Remove alert"
        >
          <X className="size-4" />
        </button>
      </div>

      {file && file.name !== ALERT.fileName && (
        <div className="mt-3 flex items-start gap-2 rounded-lg border border-gap-200 bg-gap-50 px-3 py-2.5 text-[12.5px] leading-relaxed text-gap-700">
          <Info className="mt-0.5 size-4 shrink-0" />
          PDF analysis is not active in this demonstration. The details below come from the preconfigured sample
          alert.
        </div>
      )}

      <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-[168px_1fr]">
        <button
          type="button"
          onClick={() => dispatch({ type: 'openSource', evidenceId: 'PH-017' })}
          className="group relative hidden self-start sm:block"
          aria-label="Preview the crisis alert document"
        >
          <AlertThumbnail />
          <span className="absolute inset-x-0 bottom-2 mx-auto w-fit rounded-full bg-ink-900/85 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            Preview document
          </span>
        </button>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <Eyebrow>Extracted alert information</Eyebrow>
            <span className="text-[11px] text-ink-400">Sample data · illustrative</span>
          </div>
          <dl className="divide-y divide-line-soft border-y border-line-soft">
            {fields.map((f) => (
              <div key={f.label} className="grid grid-cols-[132px_1fr] items-baseline gap-3 py-2.5 text-[13.5px]">
                <dt className="text-ink-500">{f.label}</dt>
                <dd className="text-ink-900">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[13px] leading-relaxed text-ink-600">{ALERT.summary}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-col items-stretch gap-3 border-t border-line-soft pt-5 sm:flex-row sm:items-center">
        <div className="flex-1 text-[12.5px] leading-relaxed text-ink-500">
          Research is simulated with a fixed sample dataset (about 6 seconds). No live data sources are contacted.
        </div>
        <Button variant="primary" size="lg" onClick={() => dispatch({ type: 'startResearch' })} autoFocus>
          Generate Briefing Note
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  )
}

function AlertThumbnail() {
  return (
    <div className="aspect-[1/1.414] w-full overflow-hidden rounded-[4px] border border-line bg-white p-3 shadow-paper transition-transform group-hover:-translate-y-0.5">
      <div className="flex items-center justify-between">
        <div className="h-1.5 w-10 rounded-sm bg-accent-500" />
        <div className="text-[5px] font-semibold text-ink-400">DEMO</div>
      </div>
      <div className="mt-3 text-[7.5px] leading-tight font-semibold text-ink-900">
        Philippines Severe Typhoon Emergency — Crisis Alert
      </div>
      <div className="mt-2 space-y-[3px]">
        {[92, 84, 96, 70].map((w, i) => (
          <div key={i} className="h-[3px] rounded-sm bg-ink-100" style={{ width: `${w}%` }} />
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-1">
        {['Type', 'Country · PH', 'Affected', 'Needs'].map((l) => (
          <div key={l} className="rounded-sm border border-line-soft p-1">
            <div className="text-[4.5px] text-ink-400 uppercase">{l}</div>
            <div className="mt-0.5 h-[3px] w-3/4 rounded-sm bg-ink-200" />
          </div>
        ))}
      </div>
      <div className="mt-3 space-y-[3px]">
        {[96, 88, 93, 80, 90, 62].map((w, i) => (
          <div key={i} className="h-[3px] rounded-sm bg-ink-100" style={{ width: `${w}%` }} />
        ))}
      </div>
      <div className="mt-3 space-y-[3px]">
        {[90, 94, 72].map((w, i) => (
          <div key={i} className="h-[3px] rounded-sm bg-ink-100" style={{ width: `${w}%` }} />
        ))}
      </div>
    </div>
  )
}

/** Simplified Philippine flag (decorative). */
function PhFlag() {
  return (
    <svg viewBox="0 0 30 15" className="h-3 w-6 rounded-[2px] ring-1 ring-ink-200" aria-hidden>
      <rect width="30" height="7.5" fill="#0038a8" />
      <rect y="7.5" width="30" height="7.5" fill="#ce1126" />
      <path d="M0 0 L13 7.5 L0 15 Z" fill="#fff" />
      <circle cx="4.6" cy="7.5" r="1.6" fill="#fcd116" />
    </svg>
  )
}
