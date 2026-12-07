import { Note } from '@plugins/ui/note'
import { Tone } from '@plugins/ui/ui.interfaces'

interface IInlineRetryNoteProps {
  message: string
  onRetry: () => void
}

export function InlineRetryNote({ message, onRetry }: IInlineRetryNoteProps) {
  return (
    <Note tone={Tone.Warn}>
      <b className="font-semibold">{message}</b>{' '}
      <button type="button" onClick={onRetry} className="font-semibold underline">
        Try again
      </button>
    </Note>
  )
}
