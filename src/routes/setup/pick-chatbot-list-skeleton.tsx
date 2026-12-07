import { Skeleton } from '@plugins/ui/skeleton'
import { Surface } from '@plugins/ui/surface'

const SKELETON_ROWS = [0, 1, 2]

export function PickChatbotListSkeleton() {
  return (
    <Surface className="mb-5 space-y-3 p-3.5">
      {SKELETON_ROWS.map((row) => (
        <div key={row} className="flex items-center gap-3">
          <Skeleton className="size-9 rounded-full" />
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-3 w-1/3" />
          </div>
        </div>
      ))}
    </Surface>
  )
}
