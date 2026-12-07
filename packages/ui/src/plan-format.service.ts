import type { IPlanHighlight, IUsageMeter } from '@plugins/types/monetization'
import {
  BillingInterval,
  PlanFeatureType,
  SubscriptionStatus,
} from '@plugins/types/monetization.enums'

import type {
  IFeatureWording,
  IFormatPricePayload,
  IPlanDatePrefixPayload,
  IPlanHighlightView,
} from './plan.interfaces'

const MINOR_UNITS_PER_MAJOR = 100
const UNLIMITED_VALUE = -1
const NO_VALUE = '—'
const SINGLE_UNIT = 1

const FREE_PRICE = { currency: 'USD', amountMinor: 0, interval: BillingInterval.Month }

const FEATURE_WORDING: Record<string, IFeatureWording> = {
  chatbot: { one: 'workspace', many: 'workspaces', title: 'Workspaces' },
  messageDeskTotalMessages: { one: 'message', many: 'messages', title: 'Messages' },
  webPages: { one: 'page', many: 'pages', title: 'Pages' },
  seoAuditsCount: { one: 'SEO audit', many: 'SEO audits', title: 'SEO audits' },
}

export function featureTitle(feature: Pick<IPlanHighlight, 'featureKey' | 'name'>) {
  return FEATURE_WORDING[feature.featureKey]?.title ?? feature.name
}

function featureNoun(highlight: IPlanHighlight) {
  const wording = FEATURE_WORDING[highlight.featureKey]
  if (wording === undefined) {
    return highlight.unit ?? highlight.name.toLowerCase()
  }
  return highlight.value === SINGLE_UNIT ? wording.one : wording.many
}

const SCHEDULED_CANCELLATION_PREFIX = 'Cancels on'

const DATE_PREFIXES: Record<SubscriptionStatus, string> = {
  [SubscriptionStatus.Active]: 'Renews on',
  [SubscriptionStatus.PastDue]: 'Payment was due',
  [SubscriptionStatus.Canceled]: 'Access ends on',
  [SubscriptionStatus.Expired]: 'Expired on',
}

export function resolvePlanDatePrefix(payload: IPlanDatePrefixPayload) {
  if (payload.cancelAtPeriodEnd && payload.status === SubscriptionStatus.Active) {
    return SCHEDULED_CANCELLATION_PREFIX
  }
  return DATE_PREFIXES[payload.status]
}

const INTERVAL_LABELS: Record<BillingInterval, string> = {
  [BillingInterval.Month]: '/mo',
  [BillingInterval.Year]: '/yr',
}

function isRenderableAmount(amountMinor: number) {
  return Number.isFinite(amountMinor) && amountMinor >= 0
}

export function formatPrice(payload: IFormatPricePayload) {
  const price = payload.price ?? (payload.isFree ? FREE_PRICE : null)
  if (price === null || !isRenderableAmount(price.amountMinor)) {
    return { amountLabel: NO_VALUE, intervalLabel: '' }
  }

  const major = price.amountMinor / MINOR_UNITS_PER_MAJOR
  const amountLabel = new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: price.currency,
    maximumFractionDigits: Number.isInteger(major) ? 0 : 2,
  }).format(major)

  return { amountLabel, intervalLabel: INTERVAL_LABELS[price.interval] ?? '' }
}

export function formatHighlight(highlight: IPlanHighlight) {
  if (highlight.type === PlanFeatureType.Boolean) {
    return {
      label: highlight.name,
      isIncluded: highlight.value === true,
    } satisfies IPlanHighlightView
  }

  if (highlight.value === UNLIMITED_VALUE) {
    return {
      label: `Unlimited ${highlight.unit ?? highlight.name.toLowerCase()}`,
      isIncluded: true,
    }
  }

  if (highlight.value === 0) {
    return { label: highlight.name, isIncluded: false }
  }

  const amount =
    typeof highlight.value === 'number' ? highlight.value.toLocaleString() : String(highlight.value)
  return { label: `${amount} ${featureNoun(highlight)}`, isIncluded: true }
}

export function formatMeterLimit(meter: IUsageMeter) {
  return meter.limit === UNLIMITED_VALUE ? 'Unlimited' : meter.limit.toLocaleString()
}

export function formatPlanDate(value: string | null) {
  if (value === null) {
    return null
  }
  const parsed = Date.parse(value)
  if (Number.isNaN(parsed)) {
    return null
  }
  return new Date(parsed).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function formatLimit(meter: IUsageMeter) {
  const unit = meter.unit ?? ''
  const used = meter.used.toLocaleString()

  if (meter.limit === UNLIMITED_VALUE) {
    return `${used} ${unit} used · Unlimited`.replace(/\s+/g, ' ').trim()
  }

  return `${used} of ${meter.limit.toLocaleString()} ${unit}`.replace(/\s+/g, ' ').trim()
}
