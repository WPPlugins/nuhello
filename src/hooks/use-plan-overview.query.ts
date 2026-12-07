import { useQuery } from '@tanstack/react-query'
import { ApiServices } from '@plugins/api-client/apis'
import { composePlanOverview } from '@plugins/ui/plan-overview.compose'

import { getNuhelloConfig } from '@/config/client-config'

export function usePlanOverviewQuery() {
  const { organizationId } = getNuhelloConfig()

  return useQuery({
    queryKey: ['wordpress-plan-overview', organizationId],
    queryFn: async () => {
      const [subscription, plans, usage] = await Promise.all([
        ApiServices.getCustomerSubscription(),
        ApiServices.getCustomerPlans(),
        ApiServices.getCustomerUsage(),
      ])
      return composePlanOverview({ subscription, plans, usage })
    },
    enabled: organizationId !== '',
    retry: false,
  })
}
