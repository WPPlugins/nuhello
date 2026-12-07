import { useMutation, useQueryClient } from '@tanstack/react-query'
import { ApiServices } from '@plugins/api-client/apis'

import { INBOX_CONVERSATION_QUERY_KEY, INBOX_QUERY_KEY } from '@/models/inbox.constants'
import { useSessionStore } from '@/stores/session.store'

export function useInboxReply(conversationId: string) {
  const botId = useSessionStore((state) => state.botId)
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (text: string) =>
      ApiServices.replyToWordpressInboxConversation({ botId, conversationId, text }),
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: [INBOX_QUERY_KEY] })
      void queryClient.invalidateQueries({
        queryKey: [INBOX_CONVERSATION_QUERY_KEY, botId, conversationId],
      })
    },
  })
}
