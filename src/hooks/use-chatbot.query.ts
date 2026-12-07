import { useQuery } from '@tanstack/react-query'
import { ApiServices } from '@plugins/api-client/apis'

import { useSessionStore } from '@/stores/session.store'

export const CHATBOT_EMBED_KEY = 'chatbot-embed'

export function useChatbotEmbedQuery() {
  const botId = useSessionStore((state) => state.botId)

  return useQuery({
    queryKey: [CHATBOT_EMBED_KEY, botId],
    queryFn: () => ApiServices.getChatbotEmbed(botId),
    enabled: botId !== '',
    retry: false,
  })
}
