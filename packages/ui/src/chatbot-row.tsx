import type { IChatbotOption } from './screen.interfaces'
import { ChatbotAvailability } from './screen.enums'
import { ChatbotAvatar } from './chatbot-avatar'
import { cn } from './cn'
import { AvatarTone } from './ui.interfaces'

const AVATAR_TONES: Record<ChatbotAvailability, AvatarTone> = {
  [ChatbotAvailability.Matched]: AvatarTone.Dark,
  [ChatbotAvailability.Idle]: AvatarTone.Light,
  [ChatbotAvailability.Paused]: AvatarTone.Quiet,
  [ChatbotAvailability.InUseElsewhere]: AvatarTone.Quiet,
}

interface IChatbotRowProps {
  chatbot: IChatbotOption
  isSelected: boolean
  onSelect: (chatbotId: string) => void
}

export function ChatbotRow({ chatbot, isSelected, onSelect }: IChatbotRowProps) {
  const isPaused = chatbot.availability === ChatbotAvailability.Paused

  return (
    <li>
      <button
        type="button"
        aria-pressed={isSelected}
        onClick={() => onSelect(chatbot.id)}
        className={cn(
          'flex w-full items-center gap-3 border-b border-hair-2 px-4 py-3.5 text-left last:border-b-0',
          isSelected ? 'bg-brand-50 shadow-[inset_3px_0_0_var(--color-brand)]' : 'hover:bg-sunk',
        )}
      >
        <ChatbotAvatar
          initials={chatbot.initials}
          logoUrl={chatbot.logoUrl}
          tone={AVATAR_TONES[chatbot.availability]}
        />
        <span className="min-w-0 flex-1">
          <span className={cn('block text-sm font-semibold', isPaused && 'text-muted')}>
            {chatbot.name}
          </span>
          <span className="mt-0.5 block text-[12.5px] text-muted">{chatbot.detail}</span>
        </span>
        {isSelected && (
          <span aria-hidden="true" className="flex-none text-sm font-extrabold text-brand">
            ✓
          </span>
        )}
      </button>
    </li>
  )
}
