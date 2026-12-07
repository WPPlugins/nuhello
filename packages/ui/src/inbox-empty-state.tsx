import { Inbox, SearchX } from 'lucide-react'

interface IInboxEmptyStateProps {
  searchTerm: string
}

export function InboxEmptyState({ searchTerm }: IInboxEmptyStateProps) {
  const term = searchTerm.trim()
  const hasSearch = term !== ''
  const Icon = hasSearch ? SearchX : Inbox

  return (
    <div className="flex flex-col items-center gap-2 px-6 py-14 text-center">
      <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-hair-2">
        <Icon className="size-[18px] text-faint" />
      </span>
      <p className="text-[13px] font-semibold text-ink-2">
        {hasSearch ? 'Nothing matches that search' : 'Nothing in this view yet'}
      </p>
      <p className="max-w-[230px] text-[12px] leading-relaxed text-muted">
        {hasSearch
          ? `Nothing found for “${term}”. Try a different name, subject, or email.`
          : 'Chats, handoffs and tickets from your chatbot land here as soon as they come in.'}
      </p>
    </div>
  )
}
