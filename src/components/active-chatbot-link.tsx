import { NavLink } from 'react-router'
import { ChatbotAvatar } from '@plugins/ui/chatbot-avatar'
import { Skeleton } from '@plugins/ui/skeleton'

import { getNuhelloConfig } from '@/config/client-config'
import { useOwnedChatbotsQuery } from '@/hooks/use-owned-chatbots.query'
import { toChatbotOption } from '@/services/chatbot-option.service'
import { useSessionStore } from '@/stores/session.store'

export function ActiveChatbotLink() {
  const botId = useSessionStore((state) => state.botId)
  const { siteLabel } = getNuhelloConfig()
  const { data, isPending, isError, refetch } = useOwnedChatbotsQuery()

  if (isPending) {
    return <Skeleton className="h-8 w-40 rounded-full" />
  }

  if (isError) {
    return (
      <button
        type="button"
        onClick={() => void refetch()}
        className="text-[11.5px] font-medium text-crit underline"
      >
        Chatbots didn&apos;t load — try again
      </button>
    )
  }

  const active = data.find((chatbot) => chatbot.id === botId)
  if (active === undefined) {
    return null
  }

  const option = toChatbotOption({ chatbot: active, siteLabel })

  return (
    <NavLink
      to="/settings"
      title="Change the chatbot running on this site"
      className="group flex items-center gap-2 rounded-full border border-hair py-1 pl-1 pr-3 transition-colors hover:border-brand-100 hover:bg-brand-50"
    >
      <ChatbotAvatar
        initials={option.initials}
        logoUrl={option.logoUrl}
        className="size-6 text-[10px]"
      />
      <span className="max-w-[160px] truncate text-[13px] font-semibold">{active.name}</span>
      <span className="text-[11.5px] font-medium text-muted group-hover:text-brand">Change</span>
    </NavLink>
  )
}
