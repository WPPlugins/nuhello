import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { STORE_ACCESS_QUERY_KEY } from '@/hooks/use-store-access.query'
import { connectStore, toStoreErrorMessage } from '@/services/store.service'

export function useConnectStoreMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: connectStore,
    onSuccess: () => toast.success('nuhello can now read your store orders.'),
    onError: (error: unknown) => toast.error(toStoreErrorMessage(error)),
    onSettled: () => queryClient.invalidateQueries({ queryKey: STORE_ACCESS_QUERY_KEY }),
  })
}
