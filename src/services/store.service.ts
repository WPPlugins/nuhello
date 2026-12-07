import { getNuhelloConfig } from '@/config/client-config'
import { WordpressRestMethod } from '@/models/store.enums'
import type { IStoreAccessState } from '@/models/store.interfaces'
import { requestWordpress } from '@/services/wordpress-rest.service'

const MALFORMED_MESSAGE = 'WordPress returned a malformed store response.'
const UNREACHABLE_MESSAGE = 'Could not reach your store. Try again.'

function isStoreAccessState(value: unknown): value is IStoreAccessState {
  return (
    typeof value === 'object' &&
    value !== null &&
    'isWooCommerceActive' in value &&
    typeof value.isWooCommerceActive === 'boolean' &&
    'hasStoredKey' in value &&
    typeof value.hasStoredKey === 'boolean' &&
    'grantedScopes' in value &&
    Array.isArray(value.grantedScopes)
  )
}

function parseStoreAccessState(value: unknown) {
  if (!isStoreAccessState(value)) {
    throw new Error(MALFORMED_MESSAGE)
  }
  return value
}

function callStoreRoute(method: WordpressRestMethod) {
  return requestWordpress({
    url: getNuhelloConfig().storeUrl,
    method,
    body: null,
    parse: parseStoreAccessState,
  })
}

export async function readStoreAccess() {
  return callStoreRoute(WordpressRestMethod.Get)
}

export async function connectStore() {
  return callStoreRoute(WordpressRestMethod.Post)
}

export async function disconnectStore() {
  return callStoreRoute(WordpressRestMethod.Delete)
}

export function toStoreErrorMessage(error: unknown) {
  return error instanceof Error && error.message !== '' ? error.message : UNREACHABLE_MESSAGE
}
