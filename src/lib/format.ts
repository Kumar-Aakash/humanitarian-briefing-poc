const dateTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'UTC',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})

const dateOnly = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'UTC',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

export function formatDateTime(ms: number): string {
  return `${dateTime.format(ms).replace(',', ' ·')} UTC`
}

export function formatDate(iso: string): string {
  return dateOnly.format(new Date(`${iso}T00:00:00Z`))
}

export function formatElapsed(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000))
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

/** Split an excerpt into plain and highlighted parts. */
export function splitExcerpt(excerpt: string, highlight?: string): { text: string; mark: boolean }[] {
  if (highlight) {
    const plain = excerpt.replace(/\[\[|\]\]/g, '')
    const i = plain.indexOf(highlight)
    if (i >= 0) {
      return [
        { text: plain.slice(0, i), mark: false },
        { text: highlight, mark: true },
        { text: plain.slice(i + highlight.length), mark: false },
      ].filter((p) => p.text)
    }
  }
  return excerpt
    .split(/(\[\[.*?\]\])/)
    .filter(Boolean)
    .map((part) =>
      part.startsWith('[[') ? { text: part.slice(2, -2), mark: true } : { text: part, mark: false },
    )
}
