export interface IStoreAccessState {
  isWooCommerceActive: boolean
  hasStoredKey: boolean
  grantedScopes: string[]
  lastSyncedAt: string | null
}
