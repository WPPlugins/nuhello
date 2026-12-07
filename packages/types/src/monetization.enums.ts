export enum BillingState {
  Managed = 'MANAGED',
  ShopifyManaged = 'SHOPIFY_MANAGED',
  Unbilled = 'UNBILLED',
}

export enum BillingProvider {
  None = 'NONE',
  Stripe = 'STRIPE',
  Shopify = 'SHOPIFY',
}

export enum ShopifyChargeOutcome {
  ConfirmationRequired = 'CONFIRMATION_REQUIRED',
  AlreadyOnPlan = 'ALREADY_ON_PLAN',
}

export enum ShopifyConfirmOutcome {
  Applied = 'applied',
  Unchanged = 'unchanged',
}

export enum SubscriptionStatus {
  Active = 'ACTIVE',
  PastDue = 'PAST_DUE',
  Canceled = 'CANCELED',
  Expired = 'EXPIRED',
}

export enum PlanFeatureType {
  Boolean = 'BOOLEAN',
  Metered = 'METERED',
  Config = 'CONFIG',
}

export enum BillingInterval {
  Month = 'month',
  Year = 'year',
}
