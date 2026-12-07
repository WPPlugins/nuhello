import { useQuery } from '@tanstack/react-query'
import { ApiServices } from '@plugins/api-client/apis'

import { useSessionStore } from '@/stores/session.store'

const CONVERSATIONS_KEY = 'home-conversations'
const CUSTOMERS_KEY = 'home-customers'
const SENTIMENT_KEY = 'home-sentiment'
const INBOX_KEY = 'home-inbox'
const UPTIME_KEY = 'home-uptime'
const BRAND_HEALTH_KEY = 'home-brand-health'

export function useHomeConversationsQuery() {
  const botId = useSessionStore((state) => state.botId)

  return useQuery({
    queryKey: [CONVERSATIONS_KEY, botId],
    queryFn: () => ApiServices.getWordpressHomeConversations(botId),
    enabled: botId !== '',
    retry: false,
  })
}

export function useHomeCustomersQuery() {
  const botId = useSessionStore((state) => state.botId)

  return useQuery({
    queryKey: [CUSTOMERS_KEY, botId],
    queryFn: () => ApiServices.getWordpressHomeCustomers(botId),
    enabled: botId !== '',
    retry: false,
  })
}

export function useHomeSentimentQuery() {
  const botId = useSessionStore((state) => state.botId)

  return useQuery({
    queryKey: [SENTIMENT_KEY, botId],
    queryFn: () => ApiServices.getWordpressHomeSentiment(botId),
    enabled: botId !== '',
    retry: false,
  })
}

export function useHomeInboxQuery() {
  const botId = useSessionStore((state) => state.botId)

  return useQuery({
    queryKey: [INBOX_KEY, botId],
    queryFn: () => ApiServices.getWordpressHomeInbox(botId),
    enabled: botId !== '',
    retry: false,
  })
}

export function useHomeUptimeQuery() {
  const botId = useSessionStore((state) => state.botId)

  return useQuery({
    queryKey: [UPTIME_KEY, botId],
    queryFn: () => ApiServices.getWordpressHomeUptime(botId),
    enabled: botId !== '',
    retry: false,
  })
}

export function useHomeBrandHealthQuery() {
  const botId = useSessionStore((state) => state.botId)

  return useQuery({
    queryKey: [BRAND_HEALTH_KEY, botId],
    queryFn: () => ApiServices.getWordpressHomeBrandHealth(botId),
    enabled: botId !== '',
    retry: false,
  })
}
