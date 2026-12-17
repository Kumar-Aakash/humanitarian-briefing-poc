import { useLayoutEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useDemo } from '../../state/demo'

/**
 * A run of prose that becomes editable in edit mode. React does not manage the
 * children of the span, so the caret is never disturbed while typing.
 */
export function EditableText({ k, original }: { k: string; original: string }) {
  const { state, dispatch } = useDemo()
  const { t } = useTranslation()
  const ref = useRef<HTMLSpanElement>(null)
  const text = state.textEdits[k] ?? original
  const editable = state.editMode && state.approvedAt === null

  useLayoutEffect(() => {
    const el = ref.current
    if (el && document.activeElement !== el) el.textContent = text
  }, [text, editable])

  return (
    <span
      ref={ref}
      contentEditable={editable || undefined}
      suppressContentEditableWarning
      spellCheck={editable}
      data-editable={editable ? 'true' : undefined}
      role={editable ? 'textbox' : undefined}
      aria-label={editable ? t('doc.editText') : undefined}
      onBlur={(e) => {
        const value = (e.currentTarget.textContent ?? '').replace(/\s+/g, ' ')
        dispatch({ type: 'editText', key: k, value, original })
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault()
          e.currentTarget.blur()
        } else if (e.key === 'Escape') {
          e.currentTarget.textContent = text
          e.currentTarget.blur()
        }
      }}
      onPaste={(e) => {
        e.preventDefault()
        document.execCommand('insertText', false, e.clipboardData.getData('text/plain'))
      }}
    />
  )
}
