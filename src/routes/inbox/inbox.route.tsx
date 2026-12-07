import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@plugins/ui/button'
import { cn } from '@plugins/ui/cn'
import { Field } from '@plugins/ui/field'
import { InboxFilterChips } from '@plugins/ui/inbox-filter-chips'
import { DEFAULT_INBOX_FILTER, inboxFilterOf } from '@plugins/ui/inbox-filter.constants'
import { InboxListPanel } from '@plugins/ui/inbox-list-panel'
import { toInboxRow } from '@plugins/ui/inbox-row.service'
import { Surface } from '@plugins/ui/surface'
import { useInboxKeyboardNav } from '@plugins/ui/use-inbox-keyboard-nav'
import { ButtonSize, ButtonVariant } from '@plugins/ui/ui.interfaces'

import { InlineRetryNote } from '@/components/inline-retry-note'
import { WordpressInboxDetail } from '@/components/wordpress-inbox-detail'
import { useDebouncedValue } from '@/hooks/use-debounced-value'
import { useInboxQuery } from '@/hooks/use-inbox.query'

const PANE_GRID = 'lg:h-[calc(100vh-250px)] lg:min-h-[540px] lg:grid-cols-[minmax(300px,360px)_1fr]'

export function InboxRoute() {
  const [filterKey, setFilterKey] = useState(DEFAULT_INBOX_FILTER.key)
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState('')
  const [isReadingRow, setIsReadingRow] = useState(false)
  const debouncedSearch = useDebouncedValue(search)

  const filter = inboxFilterOf(filterKey)
  const { data, isPending, isError, refetch } = useInboxQuery({
    queue: filter.queue,
    searchTerm: debouncedSearch,
  })

  const rows = (data?.items ?? []).map((item) => toInboxRow(item))
  const selected = rows.find((row) => row.id === selectedId) ?? rows[0]

  const openRow = (rowId: string) => {
    setSelectedId(rowId)
    setIsReadingRow(true)
  }

  useInboxKeyboardNav({
    tickets: rows,
    selectedId: selected?.id ?? '',
    onSelect: setSelectedId,
    onOpen: openRow,
  })

  return (
    <div className="space-y-4">
      <h2 className="sr-only">Support inbox</h2>

      <div className="flex flex-wrap items-center gap-2.5">
        <Field
          type="search"
          aria-label="Search the inbox"
          placeholder="Search people, subjects, emails"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="h-9 w-full max-w-[240px]"
        />
        <InboxFilterChips
          counts={data?.queue_counts ?? null}
          activeKey={filterKey}
          onChange={setFilterKey}
        />
      </div>

      {isError && (
        <InlineRetryNote message="Could not load the inbox." onRetry={() => void refetch()} />
      )}

      <div className={cn('grid gap-4', PANE_GRID)}>
        <Surface
          className={cn('flex min-h-0 flex-col overflow-hidden', isReadingRow && 'max-lg:hidden')}
        >
          <div className="nh-scroll min-h-0 flex-1 overflow-y-auto">
            <InboxListPanel
              list={{ rows, isPending, searchTerm: debouncedSearch }}
              selectedId={selected?.id ?? ''}
              onSelect={openRow}
            />
          </div>
        </Surface>

        <div
          className={cn(
            'flex min-h-0 flex-col gap-2.5',
            isReadingRow ? 'max-lg:flex' : 'max-lg:hidden',
          )}
        >
          <Button
            variant={ButtonVariant.Ghost}
            size={ButtonSize.Small}
            className="self-start pl-2 lg:hidden"
            onClick={() => setIsReadingRow(false)}
          >
            <ArrowLeft className="size-4" />
            Back to inbox
          </Button>

          <div className="min-h-0 flex-1">
            {selected === undefined ? (
              <Surface className="grid h-full place-items-center px-4 py-10 text-center text-[13px] text-muted">
                Pick a chat or ticket to read it.
              </Surface>
            ) : (
              <WordpressInboxDetail key={selected.id} row={selected} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
