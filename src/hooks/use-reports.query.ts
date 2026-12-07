import { useQuery } from '@tanstack/react-query'
import { ApiServices } from '@plugins/api-client/apis'

import { useSessionStore } from '@/stores/session.store'

const TICKETS_REPORT_KEY = 'tickets-report'
const TRAFFIC_REPORT_KEY = 'traffic-report'

export function useTicketsReportQuery() {
  const botId = useSessionStore((state) => state.botId)

  return useQuery({
    queryKey: [TICKETS_REPORT_KEY, botId],
    queryFn: () => ApiServices.getTicketsReport(botId),
    enabled: botId !== '',
    retry: false,
  })
}

export function useTrafficReportQuery() {
  const botId = useSessionStore((state) => state.botId)

  return useQuery({
    queryKey: [TRAFFIC_REPORT_KEY, botId],
    queryFn: () => ApiServices.getTrafficReport(botId),
    enabled: botId !== '',
    retry: false,
  })
}
