import type { IPlanOption, IUsageMeter } from '@plugins/types/monetization'

import { formatHighlight, formatPrice } from './plan-format.service'
import { Tone } from './ui.interfaces'
import type {
  IActionLabelPayload,
  IFreePlanLabelPayload,
  IPlanActionablePayload,
  IPlanCardView,
  IToPlanCardsPayload,
} from './plan.interfaces'

const UNLIMITED_LIMIT = -1
const FULL_PERCENT = 100
const WARN_PERCENT = 80
const MAX_VISIBLE_METERS = 5
const CURRENT_PLAN_LABEL = 'Current plan'
const NO_PRICE_LABEL = 'See pricing'
const BILLED_ELSEWHERE_LABEL = 'Billed elsewhere'
const CANCELLATION_SCHEDULED_LABEL = 'Starts when current plan ends'
const CANCEL_PLAN_LABEL = 'Cancel plan'

const FREE_SORT_ORDER = 0

export function isUnlimited(meter: IUsageMeter) {
  return meter.limit === UNLIMITED_LIMIT
}

export function meterPercent(meter: IUsageMeter) {
  if (isUnlimited(meter) || meter.limit <= 0) {
    return 0
  }
  return Math.min(FULL_PERCENT, Math.round((meter.used / meter.limit) * FULL_PERCENT))
}

export function meterTone(meter: IUsageMeter) {
  if (isUnlimited(meter)) {
    return Tone.Neutral
  }
  const percent = meterPercent(meter)
  if (percent >= FULL_PERCENT) {
    return Tone.Critical
  }
  return percent >= WARN_PERCENT ? Tone.Warn : Tone.Neutral
}

export function visibleMeters(meters: readonly IUsageMeter[]) {
  return meters.slice().sort((left, right) => {
    if (isUnlimited(left) !== isUnlimited(right)) {
      return isUnlimited(left) ? 1 : -1
    }
    const byPercent = meterPercent(right) - meterPercent(left)
    return byPercent === 0 ? left.name.localeCompare(right.name) : byPercent
  })
}

export function heroMeter(meters: readonly IUsageMeter[]) {
  return visibleMeters(meters).find((meter) => !isUnlimited(meter)) ?? null
}

export function topMeters(meters: readonly IUsageMeter[]) {
  return visibleMeters(meters).slice(0, MAX_VISIBLE_METERS)
}

export function hiddenMeterCount(meters: readonly IUsageMeter[]) {
  return Math.max(0, visibleMeters(meters).length - MAX_VISIBLE_METERS)
}

function actionLabelFor(payload: IActionLabelPayload) {
  if (payload.plan.isCurrent) {
    return CURRENT_PLAN_LABEL
  }
  if (payload.plan.price === null && !payload.plan.isFree) {
    return NO_PRICE_LABEL
  }
  if (!payload.plan.canPurchase && !payload.plan.isFree) {
    return BILLED_ELSEWHERE_LABEL
  }
  const isDowngrade =
    payload.currentSortOrder !== null && payload.plan.sortOrder < payload.currentSortOrder
  return `${isDowngrade ? 'Switch to' : 'Upgrade to'} ${payload.plan.name}`
}

function freePlanLabel(payload: IFreePlanLabelPayload) {
  if (!payload.plan.isFree || payload.plan.isCurrent) {
    return null
  }
  if (payload.isCancellationScheduled) {
    return CANCELLATION_SCHEDULED_LABEL
  }
  return payload.canRelease ? CANCEL_PLAN_LABEL : null
}

function surfaceOwnsBilling(plans: readonly IPlanOption[]) {
  return plans.some((plan) => !plan.isFree && !plan.isCurrent && plan.canPurchase)
}

function isActionable(payload: IPlanActionablePayload) {
  if (payload.plan.isCurrent) {
    return false
  }
  if (payload.plan.isFree) {
    return payload.canRelease
  }
  return payload.plan.canPurchase && payload.plan.price !== null
}

function isSellable(plan: IPlanOption) {
  return plan.price !== null || plan.isFree || plan.isCurrent
}

export function toPlanCards(payload: IToPlanCardsPayload) {
  const sellable = payload.plans
    .filter(isSellable)
    .slice()
    .sort((a, b) => a.sortOrder - b.sortOrder)
  const upgrade = sellable.find(
    (plan) => !plan.isFree && !plan.isCurrent && plan.sortOrder > (payload.currentSortOrder ?? -1),
  )
  const canRelease =
    surfaceOwnsBilling(sellable) &&
    (payload.currentSortOrder ?? 0) > FREE_SORT_ORDER &&
    !payload.isCancellationScheduled

  return sellable.map((plan) => {
    const price = formatPrice({ price: plan.price, isFree: plan.isFree })
    return {
      key: plan.key,
      name: plan.name,
      amountLabel: price.amountLabel,
      intervalLabel: price.intervalLabel,
      actionLabel:
        freePlanLabel({
          plan,
          isCancellationScheduled: payload.isCancellationScheduled,
          canRelease,
        }) ?? actionLabelFor({ plan, currentSortOrder: payload.currentSortOrder }),
      isCurrent: plan.isCurrent,
      isRecommended: plan.key === upgrade?.key,
      canPurchase: plan.canPurchase,
      isActionable: isActionable({ plan, canRelease }),
      highlights: plan.highlights.map((highlight) => formatHighlight(highlight)),
    } satisfies IPlanCardView
  })
}
