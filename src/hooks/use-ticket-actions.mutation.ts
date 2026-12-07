import { useMutation, useQueryClient } from '@tanstack/react-query'
import { ApiServices } from '@plugins/api-client/apis'
import type { IToggleTicketLabelPayload } from '@plugins/types/ticket'

import { INBOX_QUERY_KEY, TICKET_THREAD_QUERY_KEY } from '@/models/inbox.constants'
import { useSessionStore } from '@/stores/session.store'

interface IUseTicketActionsPayload {
  ticketId: string
  email: string
  subject: string
}

export function useTicketActions(payload: IUseTicketActionsPayload) {
  const botId = useSessionStore((state) => state.botId)
  const queryClient = useQueryClient()

  const refresh = () => {
    void queryClient.invalidateQueries({ queryKey: [INBOX_QUERY_KEY] })
    void queryClient.invalidateQueries({ queryKey: [TICKET_THREAD_QUERY_KEY, payload.ticketId] })
  }

  const toggleLabel = useMutation({
    mutationFn: (label: IToggleTicketLabelPayload) =>
      ApiServices.updateWordpressTicketLabel({
        ticketId: payload.ticketId,
        label: label.label,
        value: label.value,
      }),
    onSettled: refresh,
  })

  const sendReply = useMutation({
    mutationFn: (body: string) =>
      ApiServices.replyToWordpressTicket({
        ticketId: payload.ticketId,
        botId,
        email: payload.email,
        subject: payload.subject,
        body,
      }),
    onSettled: refresh,
  })

  return { toggleLabel, sendReply }
}
