import type { ITicketMessage } from '@plugins/types/ticket'

import { ReplyComposer } from './reply-composer'
import { Surface } from './surface'
import { Tag } from './tag'
import { TicketThread } from './ticket-thread'

const VISITOR_RECIPIENT = 'the visitor'
const REPLY_FAILURE = 'Could not send that reply. Try again.'

interface IConversationDetailProps {
  title: string
  messages: readonly ITicketMessage[]
  isReplyFailed: boolean
  onReply: (text: string) => void
}

export function ConversationDetail({
  title,
  messages,
  isReplyFailed,
  onReply,
}: IConversationDetailProps) {
  return (
    <Surface className="flex h-full min-h-0 flex-col overflow-hidden">
      <header className="flex flex-none items-start gap-3 border-b border-hair px-4 py-3.5">
        <h2 className="min-w-0 flex-1 truncate text-[15px] font-semibold tracking-[-0.2px]">
          {title}
        </h2>
        <Tag label="Chat" className="mt-0.5" />
      </header>

      <div className="nh-scroll min-h-0 flex-1 overflow-y-auto px-4 py-4">
        {messages.length === 0 ? (
          <p className="py-10 text-center text-[12.5px] text-muted">
            No messages in this conversation yet.
          </p>
        ) : (
          <TicketThread messages={messages} />
        )}
      </div>

      <div className="flex-none border-t border-hair bg-white p-4">
        {isReplyFailed && <p className="mb-2 text-[12px] text-crit">{REPLY_FAILURE}</p>}
        <ReplyComposer recipient={VISITOR_RECIPIENT} onSend={onReply} />
      </div>
    </Surface>
  )
}
