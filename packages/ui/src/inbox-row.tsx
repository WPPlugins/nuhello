import { useEffect, useRef } from 'react'
import { Mail, MessageCircle, Star } from 'lucide-react'
import { InboxItemKind } from '@plugins/types/inbox.enums'

import { Avatar } from './avatar'
import { cn } from './cn'
import { INBOX_QUEUE_LABELS, INBOX_QUEUE_TONES } from './inbox-filter.constants'
import type { IInboxRow } from './inbox.interfaces'
import { Tag } from './tag'
import { formatTicketTime } from './ticket-time.service'

interface IInboxRowProps {
  row: IInboxRow
  isSelected: boolean
  onSelect: (rowId: string) => void
}

export function InboxRow({ row, isSelected, onSelect }: IInboxRowProps) {
  const rowRef = useRef<HTMLLIElement>(null)
  const KindIcon = row.kind === InboxItemKind.Ticket ? Mail : MessageCircle
  const kindLabel = row.kind === InboxItemKind.Ticket ? 'Ticket' : 'Chat'

  useEffect(() => {
    if (isSelected) {
      rowRef.current?.scrollIntoView({ block: 'nearest' })
    }
  }, [isSelected])

  return (
    <li ref={rowRef}>
      <button
        type="button"
        aria-current={isSelected}
        onClick={() => onSelect(row.id)}
        className={cn(
          'flex w-full gap-2.5 border-b border-hair-2 py-3 pl-2 pr-3.5 text-left transition-colors last:border-b-0',
          'focus-visible:bg-brand-50 focus-visible:outline-none',
          isSelected ? 'bg-brand-50 shadow-[inset_3px_0_0_var(--color-brand)]' : 'hover:bg-sunk',
        )}
      >
        <span className="flex w-2 flex-none justify-center pt-3.5">
          {row.isUnread && (
            <span role="img" aria-label="Unread" className="size-1.5 rounded-full bg-brand" />
          )}
        </span>

        <Avatar initials={row.initials} />

        <span className="min-w-0 flex-1">
          <span className="flex items-baseline gap-1.5">
            <span
              className={cn(
                'truncate text-[13.5px]',
                row.isUnread ? 'font-bold text-ink' : 'font-semibold text-ink-2',
              )}
            >
              {row.person}
            </span>
            {row.isStarred && (
              <Star
                role="img"
                aria-label="Starred"
                fill="currentColor"
                className="size-3 flex-none translate-y-px text-[#D6890A]"
              />
            )}
            <span className="ml-auto flex-none text-[11.5px] tabular-nums text-faint">
              {formatTicketTime(row.receivedAt)}
            </span>
          </span>

          <span
            className={cn(
              'mt-0.5 flex items-center gap-1.5 text-[13px]',
              row.isUnread ? 'font-semibold text-ink' : 'text-ink-2',
            )}
          >
            <KindIcon role="img" aria-label={kindLabel} className="size-3.5 flex-none text-faint" />
            <span className="truncate">{row.subject}</span>
          </span>

          <span className="mt-1 flex items-center gap-2">
            <span className="min-w-0 flex-1 truncate text-[12px] text-faint">{row.preview}</span>
            <Tag
              label={INBOX_QUEUE_LABELS[row.queue]}
              tone={INBOX_QUEUE_TONES[row.queue]}
              hasDot
              className="px-2 py-0.5 text-[10.5px]"
            />
          </span>
        </span>
      </button>
    </li>
  )
}
