import { useState } from 'react'

import { Avatar } from './avatar'
import { cn } from './cn'
import { AvatarTone } from './ui.interfaces'

interface IChatbotAvatarProps {
  initials: string
  logoUrl: string | null
  tone?: AvatarTone
  className?: string
}

export function ChatbotAvatar({ initials, logoUrl, tone, className }: IChatbotAvatarProps) {
  const [hasFailed, setHasFailed] = useState(false)

  if (logoUrl === null || logoUrl === '' || hasFailed) {
    return <Avatar initials={initials} tone={tone} className={className} />
  }

  return (
    <img
      src={logoUrl}
      alt=""
      loading="lazy"
      onError={() => setHasFailed(true)}
      className={cn('size-8 flex-none rounded-chip border border-hair object-cover', className)}
    />
  )
}
