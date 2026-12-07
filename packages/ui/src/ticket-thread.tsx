import type { ITicketMessage } from '@plugins/types/ticket'

import { Avatar } from './avatar'
import { cn } from './cn'
import { formatTicketTime } from './ticket-time.service'
import { AvatarTone } from './ui.interfaces'

interface ITicketThreadProps {
  messages: readonly ITicketMessage[]
}

export function TicketThread({ messages }: ITicketThreadProps) {
  return (
    <ol className="flex flex-col gap-3.5">
      {messages.map((message) => (
        <li key={message.id} className="flex gap-3">
          <Avatar
            initials={message.initials}
            tone={message.isOutbound ? AvatarTone.Dark : AvatarTone.Light}
          />
          <div
            className={cn(
              'min-w-0 flex-1 rounded-box px-4 py-3.5',
              message.isOutbound ? 'bg-brand-50' : 'bg-sunk',
            )}
          >
            <div className="mb-1.5 flex items-baseline gap-2">
              <b className="text-[13px] font-semibold">{message.author}</b>
              <time className="ml-auto flex-none text-[11.5px] text-faint">
                {formatTicketTime(message.sentAt)}
              </time>
            </div>
            <p className="text-[13.5px] text-ink-2">{message.body}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
