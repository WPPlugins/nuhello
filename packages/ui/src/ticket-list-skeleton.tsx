import { Skeleton } from './skeleton'

const SKELETON_ROWS = [0, 1, 2, 3, 4, 5]

export function TicketListSkeleton() {
  return (
    <ul>
      {SKELETON_ROWS.map((row) => (
        <li
          key={row}
          className="flex gap-2.5 border-b border-hair-2 py-3 pl-4 pr-3.5 last:border-b-0"
        >
          <Skeleton className="size-8 flex-none rounded-chip" />
          <span className="block min-w-0 flex-1 space-y-1.5 pt-1">
            <Skeleton className="h-3 w-1/2" />
            <Skeleton className="h-3 w-4/5" />
            <Skeleton className="h-2.5 w-2/3" />
          </span>
        </li>
      ))}
    </ul>
  )
}
