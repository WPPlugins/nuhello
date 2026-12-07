import { useQuery } from '@tanstack/react-query'
import { ApiServices } from '@plugins/api-client/apis'

import { useSessionStore } from '@/stores/session.store'

const VOC_OVERVIEW_KEY = 'voc-overview'

export function useVocOverviewQuery() {
  const botId = useSessionStore((state) => state.botId)

  return useQuery({
    queryKey: [VOC_OVERVIEW_KEY, botId],
    queryFn: () => ApiServices.getVocOverview(botId),
    enabled: botId !== '',
    retry: false,
  })
}
