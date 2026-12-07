import type { IInboxQueueCounts } from '@plugins/types/inbox'
import type { InboxFilterKey } from '@plugins/types/inbox.enums'

import { cn } from './cn'
import { INBOX_FILTERS, readInboxFilterCount } from './inbox-filter.constants'

interface IInboxFilterChipsProps {
  counts: IInboxQueueCounts | null
  activeKey: InboxFilterKey
  onChange: (key: InboxFilterKey) => void
}

export function InboxFilterChips({ counts, activeKey, onChange }: IInboxFilterChipsProps) {
  return (
    <>
      {INBOX_FILTERS.map((filter) => {
        const count = readInboxFilterCount({ counts, filter })
        return (
          <button
            key={filter.key}
            type="button"
            aria-pressed={activeKey === filter.key}
            onClick={() => onChange(filter.key)}
            className={cn(
              'rounded-full px-2.5 py-1 text-[11.5px] font-semibold',
              activeKey === filter.key
                ? 'bg-brand-100 text-brand'
                : 'bg-hair-2 text-muted hover:text-ink-2',
            )}
          >
            {filter.label}
            {count !== null && count > 0 && <span className="ml-1 tabular-nums">{count}</span>}
          </button>
        )
      })}
    </>
  )
}
