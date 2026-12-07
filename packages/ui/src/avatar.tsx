import { cn } from './cn'
import { AvatarTone } from './ui.interfaces'

interface IAvatarProps {
  initials: string
  tone?: AvatarTone
  className?: string
}

const TONE_CLASSES: Record<AvatarTone, string> = {
  [AvatarTone.Light]: 'bg-brand-100 text-brand',
  [AvatarTone.Dark]: 'bg-brand text-white',
  [AvatarTone.Quiet]: 'bg-hair-2 text-faint',
}

export function Avatar({ initials, tone = AvatarTone.Light, className }: IAvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid size-8 flex-none place-items-center rounded-chip text-[11.5px] font-bold',
        TONE_CLASSES[tone],
        className,
      )}
    >
      {initials}
    </span>
  )
}
