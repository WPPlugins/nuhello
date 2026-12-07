import { ChatbotSwitchRow } from '@plugins/ui/chatbot-switch-row'
import { SectionLabel } from '@plugins/ui/section-label'
import { Surface } from '@plugins/ui/surface'

import { getNuhelloConfig } from '@/config/client-config'
import { useSwitchChatbotMutation } from '@/hooks/use-chatbot-actions.mutation'
import { useOwnedChatbotsQuery } from '@/hooks/use-owned-chatbots.query'
import { ChatbotSwitchListSkeleton } from '@/routes/settings/chatbot-switch-list-skeleton'
import { toChatbotOption } from '@/services/chatbot-option.service'
import { useSessionStore } from '@/stores/session.store'

export function ChatbotSwitchPanel() {
  const botId = useSessionStore((state) => state.botId)
  const { siteLabel } = getNuhelloConfig()

  const { data, isLoading, isError, refetch } = useOwnedChatbotsQuery()
  const switchChatbot = useSwitchChatbotMutation()

  const chatbots = data ?? []
  const pendingId = switchChatbot.isPending ? switchChatbot.variables.botId : ''

  return (
    <>
      <SectionLabel className="mb-2">Chatbot on this site</SectionLabel>
      <Surface className="overflow-hidden">
        {isLoading && <ChatbotSwitchListSkeleton />}

        {isError && (
          <p className="px-4 py-6 text-center text-[13px] text-crit">
            Could not load your chatbots.{' '}
            <button
              type="button"
              onClick={() => void refetch()}
              className="font-semibold underline"
            >
              Try again
            </button>
          </p>
        )}

        {!isLoading && !isError && chatbots.length === 0 && (
          <p className="px-4 py-6 text-center text-[13px] text-muted">
            No chatbots on this account yet.
          </p>
        )}

        {chatbots.length > 0 && (
          <ul>
            {chatbots.map((chatbot) => (
              <ChatbotSwitchRow
                key={chatbot.id}
                chatbot={toChatbotOption({ chatbot, siteLabel })}
                isActive={chatbot.id === botId}
                pendingId={pendingId}
                onSwitch={(chatbotId) => switchChatbot.mutate({ botId: chatbotId })}
              />
            ))}
          </ul>
        )}
      </Surface>
    </>
  )
}
