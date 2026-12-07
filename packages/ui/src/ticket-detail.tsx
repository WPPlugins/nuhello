import type { ReactNode } from 'react'
import { Star } from 'lucide-react'
import type { IToggleTicketLabelPayload, ITicketThread } from '@plugins/types/ticket'
import { TicketLabel, TicketState } from '@plugins/types/ticket.enums'

import { Button } from './button'
import { cn } from './cn'
import { Surface } from './surface'
import { Tag } from './tag'
import { ReplyComposer } from './reply-composer'
import { TicketThread } from './ticket-thread'
import { TICKET_STATE_LABELS, TICKET_STATE_TONES } from './ticket-state.constants'
import { ButtonSize, ButtonVariant } from './ui.interfaces'

interface ITicketDetailProps {
  ticket: ITicketThread
  contextSlot?: ReactNode
  onReply: (body: string) => void
  onToggleLabel: (payload: IToggleTicketLabelPayload) => void
}

export function TicketDetail({ ticket, contextSlot, onReply, onToggleLabel }: ITicketDetailProps) {
  const isResolved = ticket.state === TicketState.Done

  return (
    <Surface className="flex h-full min-h-0 flex-col overflow-hidden">
      <header className="flex-none border-b border-hair px-4 py-3.5">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-[15px] font-semibold tracking-[-0.2px]">
              {ticket.subject}
            </h2>
            <p className="mt-0.5 truncate text-xs text-muted">
              {ticket.person} · {ticket.email}
            </p>
          </div>
          <Tag
            label={TICKET_STATE_LABELS[ticket.state]}
            tone={TICKET_STATE_TONES[ticket.state]}
            hasDot
            className="mt-0.5"
          />
        </div>

        <div className="mt-3 flex items-center gap-2">
          <Button
            size={ButtonSize.Small}
            onClick={() => onToggleLabel({ label: TicketLabel.Resolved, value: !isResolved })}
          >
            {isResolved ? 'Reopen' : 'Resolve'}
          </Button>
          <Button
            variant={ButtonVariant.Outline}
            size={ButtonSize.Small}
            aria-label={ticket.isStarred ? 'Remove star' : 'Star ticket'}
            aria-pressed={ticket.isStarred}
            className={cn('px-2.5', ticket.isStarred ? 'text-[#D6890A]' : 'text-muted')}
            onClick={() => onToggleLabel({ label: TicketLabel.Starred, value: !ticket.isStarred })}
          >
            <Star className="size-4" fill={ticket.isStarred ? 'currentColor' : 'none'} />
          </Button>
          <Button
            variant={ButtonVariant.Ghost}
            size={ButtonSize.Small}
            onClick={() => onToggleLabel({ label: TicketLabel.Spam, value: true })}
          >
            Spam
          </Button>
        </div>
      </header>

      {contextSlot !== undefined && <div className="flex-none">{contextSlot}</div>}

      <div className="nh-scroll min-h-0 flex-1 overflow-y-auto px-4 py-4">
        <TicketThread messages={ticket.messages} />
      </div>

      <div className="flex-none border-t border-hair bg-white p-4">
        <ReplyComposer recipient={ticket.email} onSend={onReply} />
      </div>
    </Surface>
  )
}
