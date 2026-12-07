import { useQuery } from '@tanstack/react-query'
import { ApiServices } from '@plugins/api-client/apis'

export const OWNED_CHATBOTS_KEY = 'owned-chatbots'

export function useOwnedChatbotsQuery() {
  return useQuery({
    queryKey: [OWNED_CHATBOTS_KEY],
    queryFn: () => ApiServices.listOwnedChatbots(),
  })
}
