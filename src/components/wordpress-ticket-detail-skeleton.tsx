import { Skeleton } from '@plugins/ui/skeleton'
import { Surface } from '@plugins/ui/surface'

export function WordpressTicketDetailSkeleton() {
  return (
    <Surface className="h-full space-y-3 p-4">
      <Skeleton className="h-5 w-2/3" />
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-9 w-full" />
    </Surface>
  )
}
