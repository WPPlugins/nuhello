import {
  BillingState,
  PlanFeatureType,
  SubscriptionStatus,
} from '@plugins/types/monetization.enums'

import { featureTitle } from './plan-format.service'

import type {
  ICustomerPlan,
  ICustomerPlanFeature,
  ICustomerPlanPrice,
  ICustomerSubscription,
  IPlanOverview,
  IUsageSummaryItem,
} from '@plugins/types/monetization'

const DEFAULT_CURRENCY = 'USD'

const DEFAULT_INTERVAL = 'month'

const EMPTY_LIMIT = 0

const ENTITLED_STATUSES = [SubscriptionStatus.Active, SubscriptionStatus.PastDue]

const PLAN_USAGE_FEATURE_KEYS = [
  'chatbot',
  'messageDeskTotalMessages',
  'webPages',
  'seoAuditsCount',
]

const PLAN_HIGHLIGHT_FEATURE_KEYS = [
  ...PLAN_USAGE_FEATURE_KEYS,
  'handover',
  'brandCompetitiveAnalysis',
]

interface IComposePlanOverviewPayload {
  subscription: ICustomerSubscription | null
  plans: ICustomerPlan[]
  usage: IUsageSummaryItem[]
}

export function composePlanOverview(payload: IComposePlanOverviewPayload): IPlanOverview {
  const { subscription, plans } = payload

  return {
    billingState: subscription?.billingState ?? BillingState.Unbilled,
    currentPlan: toCurrentPlan(subscription, plans),
    meters: toMeters(payload),
    plans: plans.map((plan) => toPlanOption(plan)),
  }
}

function toCurrentPlan(subscription: ICustomerSubscription | null, plans: ICustomerPlan[]) {
  if (subscription === null) {
    return null
  }
  const plan = plans.find((entry) => entry.key === subscription.planKey)

  return {
    key: subscription.planKey,
    name: plan?.name ?? subscription.planKey,
    status: subscription.status,
    provider: subscription.provider,
    shopDomain: subscription.shopify?.shopDomain ?? null,
    cancelAtPeriodEnd: subscription.cancelAtPeriodEnd,
    currentPeriodStart: subscription.currentPeriodStart,
    currentPeriodEnd: subscription.currentPeriodEnd,
  }
}

function toMeters(payload: IComposePlanOverviewPayload) {
  const { subscription, plans, usage } = payload
  if (subscription === null || !ENTITLED_STATUSES.includes(subscription.status)) {
    return []
  }
  const planFeatures = plans.find((plan) => plan.key === subscription.planKey)?.features ?? []
  const meteredKeys = planFeatures
    .filter((feature) => feature.type === PlanFeatureType.Metered)
    .map((feature) => feature.key)

  return usage
    .filter(
      (item) =>
        PLAN_USAGE_FEATURE_KEYS.includes(item.featureKey) &&
        meteredKeys.includes(item.featureKey) &&
        item.limit !== EMPTY_LIMIT,
    )
    .map((item) => toMeter(item, planFeatures, subscription))
}

function toMeter(
  item: IUsageSummaryItem,
  planFeatures: ICustomerPlanFeature[],
  subscription: ICustomerSubscription,
) {
  const feature = planFeatures.find((entry) => entry.key === item.featureKey)
  const isPeriodic = feature?.usagePeriod !== null && feature?.usagePeriod !== undefined

  return {
    featureKey: item.featureKey,
    name: featureTitle(item),
    unit: item.unit,
    category: item.category,
    used: item.used,
    limit: item.limit,
    resetsAt: isPeriodic ? subscription.currentPeriodEnd : null,
  }
}

function toPlanOption(plan: ICustomerPlan) {
  return {
    key: plan.key,
    name: plan.name,
    isFree: plan.isFree,
    isCurrent: plan.isCurrent,
    canPurchase: plan.canPurchase,
    sortOrder: plan.sortOrder,
    price: pickPrice(plan.prices),
    highlights: pickHighlights(plan.features),
  }
}

function pickPrice(prices: ICustomerPlanPrice[]) {
  const preferred =
    prices.find(
      (price) => price.currency === DEFAULT_CURRENCY && price.interval === DEFAULT_INTERVAL,
    ) ??
    prices.find((price) => price.interval === DEFAULT_INTERVAL) ??
    prices[0]

  if (preferred === undefined) {
    return null
  }

  return {
    currency: preferred.currency,
    amountMinor: preferred.amount,
    interval: preferred.interval,
  }
}

function pickHighlights(features: ICustomerPlanFeature[]) {
  return PLAN_HIGHLIGHT_FEATURE_KEYS.flatMap((key) => {
    const feature = features.find((entry) => entry.key === key)
    if (feature === undefined) {
      return []
    }
    return [
      {
        featureKey: feature.key,
        name: feature.name,
        unit: feature.unit,
        type: feature.type,
        value: feature.value,
      },
    ]
  })
}
