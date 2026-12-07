import type { SetupStep } from './setup.enums'
import type { ShopifyDataScope } from './store-access.enums'

export interface ISyncStoreAccessPayload {
  sessionToken: string
}

export interface IStoreAccessState {
  shopDomain: string
  grantedScopes: readonly ShopifyDataScope[]
  hasStoredKey: boolean
  setupStep: SetupStep
  lastSyncedAt: string | null
}

export interface IUpdateSetupStepPayload {
  shopDomain: string
  setupStep: SetupStep
}

export interface IRevokeStoreAccessPayload {
  shopDomain: string
  revokedScopes: readonly ShopifyDataScope[]
}
