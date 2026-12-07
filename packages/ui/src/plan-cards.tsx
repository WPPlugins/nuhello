import { PlanCard } from './plan-card'
import type { IPlanCardView } from './plan.interfaces'

interface IPlanCardsProps {
  plans: readonly IPlanCardView[]
  onUpgrade: (planKey: string) => void
}

export function PlanCards({ plans, onUpgrade }: IPlanCardsProps) {
  if (plans.length === 0) {
    return null
  }

  return (
    <>
      <h3 className="sr-only">Plans</h3>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan) => (
          <PlanCard key={plan.key} plan={plan} onUpgrade={onUpgrade} />
        ))}
      </div>
    </>
  )
}
