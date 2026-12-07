import { useQuery } from '@tanstack/react-query'

import { getNuhelloConfig } from '@/config/client-config'
import { readStoreAccess } from '@/services/store.service'
import { useSessionStore } from '@/stores/session.store'

export const STORE_ACCESS_QUERY_KEY = ['wordpress-store-access']

export function useStoreAccessQuery() {
  const isConnected = useSessionStore((state) => state.isConnected)
  const { isWooCommerceActive, storeUrl } = getNuhelloConfig()

  return useQuery({
    queryKey: STORE_ACCESS_QUERY_KEY,
    queryFn: readStoreAccess,
    enabled: isConnected && isWooCommerceActive && storeUrl !== '',
    retry: false,
  })
}
