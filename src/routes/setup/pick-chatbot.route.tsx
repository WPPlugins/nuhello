import { useMemo, useState } from 'react'
import { Button } from '@plugins/ui/button'
import { ChatbotRow } from '@plugins/ui/chatbot-row'
import { NuhelloLogo } from '@plugins/ui/nuhello-logo'
import { Surface } from '@plugins/ui/surface'

import { getNuhelloConfig } from '@/config/client-config'
import { usePickChatbotMutation } from '@/hooks/use-chatbot-actions.mutation'
import { useOwnedChatbotsQuery } from '@/hooks/use-owned-chatbots.query'
import { ChatbotMatchNotice } from '@/routes/setup/chatbot-match-notice'
import { NoChatbotNotice } from '@/routes/setup/no-chatbot-notice'
import { PickChatbotListSkeleton } from '@/routes/setup/pick-chatbot-list-skeleton'
import { autoSelectChatbot } from '@/services/chatbot.service'
import { toChatbotOption } from '@/services/chatbot-option.service'

export function PickChatbotRoute() {
  const { siteLabel } = getNuhelloConfig()
  const [pickedId, setPickedId] = useState('')

  const { data, isLoading, isError, refetch } = useOwnedChatbotsQuery()
  const save = usePickChatbotMutation()

  const chatbots = useMemo(() => data ?? [], [data])
  const autoId = useMemo(
    () => autoSelectChatbot({ chatbots, siteLabel })?.id ?? '',
    [chatbots, siteLabel],
  )
  const selectedId = pickedId !== '' ? pickedId : autoId
  const selected = chatbots.find((chatbot) => chatbot.id === selectedId)

  return (
    <div className="nh-root flex min-h-[calc(100vh-140px)] items-center justify-center px-4 py-8 font-sans text-ink">
      <div className="w-full max-w-[520px] rounded-art bg-white p-8 shadow-[0_1px_2px_rgba(16,12,28,.05),0_8px_24px_-12px_rgba(16,12,28,.14)]">
        <div className="mb-6 text-center">
          <NuhelloLogo className="mx-auto" />
        </div>

        <h1 className="mb-2 text-center text-xl font-semibold tracking-[-0.5px]">
          Which chatbot runs on this site?
        </h1>
        <p className="mb-6 text-center text-xs text-muted">
          {siteLabel} will show this chatbot to visitors.
        </p>

        {isLoading && <PickChatbotListSkeleton />}

        {isError && (
          <p className="py-6 text-center text-[13px] text-crit">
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

        {!isLoading && !isError && chatbots.length === 0 && <NoChatbotNotice />}

        {chatbots.length > 0 && (
          <>
            <Surface className="mb-5 overflow-hidden">
              <ul>
                {chatbots.map((chatbot) => (
                  <ChatbotRow
                    key={chatbot.id}
                    chatbot={toChatbotOption({ chatbot, siteLabel })}
                    isSelected={chatbot.id === selectedId}
                    onSelect={setPickedId}
                  />
                ))}
              </ul>
            </Surface>

            <ChatbotMatchNotice chatbots={chatbots} siteLabel={siteLabel} />

            <Button
              isFullWidth
              disabled={selected === undefined || save.isPending}
              onClick={() => {
                if (selected !== undefined) {
                  save.mutate({ botId: selected.id })
                }
              }}
            >
              {save.isPending ? 'Saving…' : `Use ${selected?.name ?? 'this chatbot'}`}
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
