import type { IInboxRow } from './inbox.interfaces'

import { InboxRow } from './inbox-row'

interface IInboxRowListProps {
  rows: readonly IInboxRow[]
  selectedId: string
  onSelect: (rowId: string) => void
}

export function InboxRowList({ rows, selectedId, onSelect }: IInboxRowListProps) {
  return (
    <ul>
      {rows.map((row) => (
        <InboxRow key={row.id} row={row} isSelected={row.id === selectedId} onSelect={onSelect} />
      ))}
    </ul>
  )
}
