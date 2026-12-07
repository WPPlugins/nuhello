import { useQuery } from '@tanstack/react-query'
import { ApiServices } from '@plugins/api-client/apis'

import { TICKET_THREAD_QUERY_KEY } from '@/models/inbox.constants'

export function useTicketThreadQuery(ticketId: string) {
  return useQuery({
    queryKey: [TICKET_THREAD_QUERY_KEY, ticketId],
    queryFn: () => ApiServices.getWordpressTicket(ticketId),
    enabled: ticketId !== '',
  })
}
