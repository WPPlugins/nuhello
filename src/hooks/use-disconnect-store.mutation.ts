import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { STORE_ACCESS_QUERY_KEY } from '@/hooks/use-store-access.query'
import { disconnectStore, toStoreErrorMessage } from '@/services/store.service'

export function useDisconnectStoreMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: disconnectStore,
    onSuccess: () => toast.success('Store access removed.'),
    onError: (error: unknown) => toast.error(toStoreErrorMessage(error)),
    onSettled: () => queryClient.invalidateQueries({ queryKey: STORE_ACCESS_QUERY_KEY }),
  })
}
