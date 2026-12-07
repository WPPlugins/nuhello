import type { IPlanOption, IPlanPrice, IUsageMeter } from '@plugins/types/monetization'
import type { SubscriptionStatus } from '@plugins/types/monetization.enums'

export interface IPlanHighlightView {
  label: string
  isIncluded: boolean
}

export interface IPlanCardView {
  key: string
  name: string
  amountLabel: string
  intervalLabel: string
  actionLabel: string
  isCurrent: boolean
  isRecommended: boolean
  canPurchase: boolean
  isActionable: boolean
  highlights: IPlanHighlightView[]
}

export interface IPlanDatePrefixPayload {
  status: SubscriptionStatus
  cancelAtPeriodEnd: boolean
}

export interface IFeatureWording {
  one: string
  many: string
  title: string
}

export interface IFormatPricePayload {
  price: IPlanPrice | null
  isFree: boolean
}

export interface IToPlanCardsPayload {
  plans: readonly IPlanOption[]
  currentSortOrder: number | null
  isCancellationScheduled: boolean
}

export interface IPlanActionablePayload {
  plan: IPlanOption
  canRelease: boolean
}

export interface IFreePlanLabelPayload {
  plan: IPlanOption
  isCancellationScheduled: boolean
  canRelease: boolean
}

export interface IActionLabelPayload {
  plan: IPlanOption
  currentSortOrder: number | null
}

export interface IMeterTonePayload {
  meter: IUsageMeter
}
