import { Skeleton } from '@plugins/ui/skeleton'

const SKELETON_ROWS = [0, 1, 2]

export function ChatbotSwitchListSkeleton() {
  return (
    <div className="space-y-3 p-3.5">
      {SKELETON_ROWS.map((row) => (
        <div key={row} className="flex items-center gap-3">
          <Skeleton className="size-9 rounded-full" />
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-3 w-1/3" />
          </div>
          <Skeleton className="h-7 w-16" />
        </div>
      ))}
    </div>
  )
}
