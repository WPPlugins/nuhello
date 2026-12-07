import { Button } from './button'
import { ChatbotAvatar } from './chatbot-avatar'
import { cn } from './cn'
import { Tag } from './tag'
import type { IChatbotOption } from './screen.interfaces'
import { AvatarTone, ButtonSize, ButtonVariant, Tone } from './ui.interfaces'

interface IChatbotSwitchRowProps {
  chatbot: IChatbotOption
  isActive: boolean
  pendingId: string
  onSwitch: (chatbotId: string) => void
}

export function ChatbotSwitchRow({
  chatbot,
  isActive,
  pendingId,
  onSwitch,
}: IChatbotSwitchRowProps) {
  return (
    <li
      className={cn(
        'flex items-center gap-3 border-b border-hair-2 px-4 py-3.5 last:border-b-0',
        isActive && 'bg-brand-50 shadow-[inset_3px_0_0_var(--color-brand)]',
      )}
    >
      <ChatbotAvatar
        initials={chatbot.initials}
        logoUrl={chatbot.logoUrl}
        tone={isActive ? AvatarTone.Dark : AvatarTone.Light}
        className="flex-none"
      />

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{chatbot.name}</p>
        <p className="mt-0.5 truncate text-[12.5px] text-muted">{chatbot.detail}</p>
      </div>

      {isActive ? (
        <Tag label="Active" tone={Tone.Brand} hasDot />
      ) : (
        <Button
          size={ButtonSize.Small}
          variant={ButtonVariant.Outline}
          disabled={pendingId !== ''}
          onClick={() => onSwitch(chatbot.id)}
        >
          {pendingId === chatbot.id ? 'Switching…' : 'Switch'}
        </Button>
      )}
    </li>
  )
}
