import { PlanOverviewSkeleton } from '@plugins/ui/plan-overview-skeleton'
import { PlanOverviewView } from '@plugins/ui/plan-overview-view'

import { InlineRetryNote } from '@/components/inline-retry-note'
import { usePlanOverviewQuery } from '@/hooks/use-plan-overview.query'
import { openBillingPage, openUsagePage } from '@/services/portal-link.service'

export function PlanRoute() {
  const { data, isPending, isError, refetch } = usePlanOverviewQuery()

  if (isPending) {
    return <PlanOverviewSkeleton />
  }

  if (isError || data === undefined) {
    return <InlineRetryNote message="Could not load your plan." onRetry={() => void refetch()} />
  }

  return (
    <PlanOverviewView
      overview={data}
      onOpenBilling={() => openBillingPage()}
      onSeeAllUsage={() => openUsagePage()}
    />
  )
}
