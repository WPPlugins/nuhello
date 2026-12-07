import type {
  BillingInterval,
  BillingProvider,
  BillingState,
  PlanFeatureType,
  ShopifyChargeOutcome,
  ShopifyConfirmOutcome,
  SubscriptionStatus,
} from './monetization.enums'

export type PlanFeatureValue = number | boolean | string

export interface IPlanPrice {
  currency: string
  amountMinor: number
  interval: BillingInterval
}

export interface IUsageMeter {
  featureKey: string
  name: string
  unit: string | null
  category: string | null
  used: number
  limit: number
  resetsAt: string | null
}

export interface IPlanHighlight {
  featureKey: string
  name: string
  unit: string | null
  type: PlanFeatureType
  value: PlanFeatureValue
}

export interface IPlanOption {
  key: string
  name: string
  isFree: boolean
  isCurrent: boolean
  canPurchase: boolean
  sortOrder: number
  price: IPlanPrice | null
  highlights: IPlanHighlight[]
}

export interface ICurrentPlan {
  key: string
  name: string
  status: SubscriptionStatus
  provider: BillingProvider
  shopDomain: string | null
  cancelAtPeriodEnd: boolean
  currentPeriodStart: string
  currentPeriodEnd: string
}

export interface IStartShopifyChargePayload {
  planKey: string
  interval?: BillingInterval
}

export interface IShopifyBillingScopeRequest {
  shopDomain: string
}

export interface IConfirmShopifyChargeRequest extends IShopifyBillingScopeRequest {
  chargeId?: string
}

export interface IShopifyConfirmResult {
  plan: ICurrentPlan | null
  outcome: ShopifyConfirmOutcome
}

export interface IStartShopifyChargeRequest extends IStartShopifyChargePayload {
  shopDomain: string
}

export interface IShopifyChargeResult {
  outcome: ShopifyChargeOutcome
  confirmationUrl: string | null
  planName: string
}

export interface IPlanOverview {
  billingState: BillingState
  currentPlan: ICurrentPlan | null
  meters: IUsageMeter[]
  plans: IPlanOption[]
}

export interface ICustomerPlanPrice {
  currency: string
  amount: number
  interval: BillingInterval
}

export interface ICustomerPlanFeature {
  key: string
  name: string
  category: string | null
  type: PlanFeatureType
  unit: string | null
  value: PlanFeatureValue
  usagePeriod: string | null
}

export interface ICustomerPlan {
  key: string
  name: string
  isFree: boolean
  isCurrent: boolean
  canPurchase: boolean
  sortOrder: number
  prices: ICustomerPlanPrice[]
  features: ICustomerPlanFeature[]
}

export interface ICustomerSubscriptionShopifyRef {
  shopDomain: string
}

export interface ICustomerSubscription {
  planKey: string
  status: SubscriptionStatus
  provider: BillingProvider
  billingState: BillingState
  shopify: ICustomerSubscriptionShopifyRef | null
  cancelAtPeriodEnd: boolean
  currentPeriodStart: string
  currentPeriodEnd: string
}

export interface IUsageSummaryItem {
  featureKey: string
  name: string
  unit: string | null
  category: string | null
  used: number
  limit: number
}
