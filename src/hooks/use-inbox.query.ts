import { useQuery } from '@tanstack/react-query'
import { ApiServices } from '@plugins/api-client/apis'

import { INBOX_CONVERSATION_QUERY_KEY, INBOX_QUERY_KEY } from '@/models/inbox.constants'
import type { IUseInboxPayload } from '@/models/inbox.interfaces'
import { useSessionStore } from '@/stores/session.store'

export function useInboxQuery(payload: IUseInboxPayload) {
  const botId = useSessionStore((state) => state.botId)

  return useQuery({
    queryKey: [INBOX_QUERY_KEY, botId, payload.queue, payload.searchTerm],
    queryFn: () =>
      ApiServices.listWordpressInbox({
        botId,
        ...(payload.queue !== null && { queue: payload.queue }),
        ...(payload.searchTerm !== '' && { search: payload.searchTerm }),
      }),
    enabled: botId !== '',
  })
}

export function useInboxConversationQuery(conversationId: string) {
  const botId = useSessionStore((state) => state.botId)

  return useQuery({
    queryKey: [INBOX_CONVERSATION_QUERY_KEY, botId, conversationId],
    queryFn: () => ApiServices.getWordpressInboxConversation({ botId, conversationId }),
    enabled: botId !== '' && conversationId !== '',
  })
}
