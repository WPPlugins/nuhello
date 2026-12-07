import type { ICurrentPlan, IPlanPrice } from '@plugins/types/monetization'
import { SubscriptionStatus } from '@plugins/types/monetization.enums'

import { Button } from './button'
import { Surface } from './surface'
import { Tag } from './tag'
import { formatPlanDate, formatPrice, resolvePlanDatePrefix } from './plan-format.service'
import { ButtonSize, ButtonVariant, SurfaceTone, Tone } from './ui.interfaces'

interface IPlanCurrentSummaryProps {
  currentPlan: ICurrentPlan
  price: IPlanPrice | null
  onOpenBilling: () => void
}

const STATUS_LABELS: Record<SubscriptionStatus, string> = {
  [SubscriptionStatus.Active]: 'Active',
  [SubscriptionStatus.PastDue]: 'Payment overdue',
  [SubscriptionStatus.Canceled]: 'Canceled',
  [SubscriptionStatus.Expired]: 'Expired',
}

const STATUS_TONES: Record<SubscriptionStatus, Tone> = {
  [SubscriptionStatus.Active]: Tone.Ok,
  [SubscriptionStatus.PastDue]: Tone.Warn,
  [SubscriptionStatus.Canceled]: Tone.Neutral,
  [SubscriptionStatus.Expired]: Tone.Critical,
}

export function PlanCurrentSummary({
  currentPlan,
  price,
  onOpenBilling,
}: IPlanCurrentSummaryProps) {
  const amount = formatPrice({ price, isFree: false })
  const endsOn = formatPlanDate(currentPlan.currentPeriodEnd)
  const datePrefix = resolvePlanDatePrefix({
    status: currentPlan.status,
    cancelAtPeriodEnd: currentPlan.cancelAtPeriodEnd,
  })

  return (
    <Surface tone={SurfaceTone.Sunk} className="mb-5 p-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold tracking-[-0.2px]">{currentPlan.name}</h2>
            <Tag
              label={STATUS_LABELS[currentPlan.status]}
              tone={STATUS_TONES[currentPlan.status]}
              hasDot
            />
          </div>
          {endsOn !== null && (
            <p className="mt-1 text-xs text-muted">
              {datePrefix} {endsOn}.
            </p>
          )}
        </div>

        <p className="text-[22px] font-bold tracking-[-0.8px] tabular-nums">
          {amount.amountLabel}
          <small className="text-[13px] font-medium tracking-normal text-muted">
            {amount.intervalLabel}
          </small>
        </p>

        <Button variant={ButtonVariant.Outline} size={ButtonSize.Small} onClick={onOpenBilling}>
          Manage billing
        </Button>
      </div>
    </Surface>
  )
}
