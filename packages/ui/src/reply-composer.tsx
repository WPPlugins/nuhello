import { useState } from 'react'
import { Button } from './button'
import { ButtonSize, ButtonVariant } from './ui.interfaces'

interface IReplyComposerProps {
  recipient: string
  onSend: (body: string) => void
  onSendAndResolve?: (body: string) => void
}

export function ReplyComposer({ recipient, onSend, onSendAndResolve }: IReplyComposerProps) {
  const [body, setBody] = useState('')
  const isEmpty = body.trim() === ''

  const handleSend = () => {
    if (isEmpty) {
      return
    }
    onSend(body.trim())
    setBody('')
  }

  const handleSendAndResolve = () => {
    if (isEmpty || onSendAndResolve === undefined) {
      return
    }
    onSendAndResolve(body.trim())
    setBody('')
  }

  return (
    <div className="overflow-hidden rounded-box border border-hair">
      <label
        htmlFor="nuhello-reply"
        className="block border-b border-hair-2 px-4 py-3 text-[13px] text-muted"
      >
        Reply to <b className="font-semibold text-ink-2">{recipient}</b>
      </label>

      <textarea
        id="nuhello-reply"
        rows={3}
        value={body}
        onChange={(event) => setBody(event.target.value)}
        placeholder="Write your reply…"
        className="block min-h-[68px] w-full resize-y px-4 py-4 text-[13.5px] text-ink outline-none placeholder:text-faint focus-visible:bg-brand-50/40"
      />

      <div className="flex gap-2 border-t border-hair-2 bg-sunk px-4 py-3">
        <Button size={ButtonSize.Small} disabled={isEmpty} onClick={handleSend}>
          Send reply
        </Button>
        {onSendAndResolve !== undefined && (
          <Button
            variant={ButtonVariant.Ghost}
            size={ButtonSize.Small}
            disabled={isEmpty}
            onClick={handleSendAndResolve}
          >
            Send and resolve
          </Button>
        )}
      </div>
    </div>
  )
}
