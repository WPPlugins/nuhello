import type { IPlanOverview } from '@plugins/types/monetization'

import { PlanBillingNotice } from './plan-billing-notice'
import { PlanCards } from './plan-cards'
import { PlanCurrentSummary } from './plan-current-summary'
import { PlanEmptyUsage } from './plan-empty-usage'
import { PlanUsagePanel } from './plan-usage-panel'
import { toPlanCards, visibleMeters } from './plan-usage.service'

interface IPlanOverviewViewProps {
  overview: IPlanOverview
  onOpenBilling: () => void
  onSeeAllUsage: () => void
}

const NO_USAGE_LABEL = 'Usage will appear here once this workspace is on an active plan.'

export function PlanOverviewView({
  overview,
  onOpenBilling,
  onSeeAllUsage,
}: IPlanOverviewViewProps) {
  const meters = visibleMeters(overview.meters)
  const currentOption = overview.plans.find((plan) => plan.key === overview.currentPlan?.key)

  return (
    <div>
      <PlanBillingNotice billingState={overview.billingState} onOpenBilling={onOpenBilling} />

      {overview.currentPlan !== null && (
        <PlanCurrentSummary
          currentPlan={overview.currentPlan}
          price={currentOption?.price ?? null}
          onOpenBilling={onOpenBilling}
        />
      )}

      {meters.length === 0 ? (
        <PlanEmptyUsage label={NO_USAGE_LABEL} />
      ) : (
        <PlanUsagePanel
          meters={meters}
          periodEndsAt={overview.currentPlan?.currentPeriodEnd ?? null}
          onSeeAllUsage={onSeeAllUsage}
        />
      )}

      <PlanCards
        plans={toPlanCards({
          plans: overview.plans,
          currentSortOrder: currentOption?.sortOrder ?? null,
          isCancellationScheduled: overview.currentPlan?.cancelAtPeriodEnd === true,
        })}
        onUpgrade={onOpenBilling}
      />
    </div>
  )
}
