import { toast } from 'sonner'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { ApiServices } from '@plugins/api-client/apis'

import { BRAND_HEALTH_OVERVIEW_KEY } from '@/hooks/use-brand-health.query'

export function useRunBrandHealthAuditMutation(botId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => ApiServices.runBrandHealthAudit(botId),
    onSuccess: () => toast.success('Audit started. This usually takes a few minutes.'),
    onError: () => toast.error('Could not start the audit. Try again.'),
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: [BRAND_HEALTH_OVERVIEW_KEY, botId] }),
  })
}
