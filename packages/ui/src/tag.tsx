import { cn } from './cn'
import { Tone } from './ui.interfaces'

interface ITagProps {
  label: string
  tone?: Tone
  hasDot?: boolean
  className?: string
}

const TONE_CLASSES: Record<Tone, string> = {
  [Tone.Neutral]: 'bg-hair-2 text-muted',
  [Tone.Ok]: 'bg-ok-bg text-ok',
  [Tone.Warn]: 'bg-warn-bg text-warn',
  [Tone.Critical]: 'bg-crit-bg text-crit',
  [Tone.Info]: 'bg-info-bg text-info',
  [Tone.Brand]: 'bg-brand-100 text-brand',
}

const TONE_DOT_CLASSES: Partial<Record<Tone, string>> = {
  [Tone.Ok]: 'bg-brand-green',
}

export function Tag({ label, tone = Tone.Neutral, hasDot = false, className }: ITagProps) {
  return (
    <span
      className={cn(
        'inline-flex flex-none items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11.5px] font-semibold',
        TONE_CLASSES[tone],
        className,
      )}
    >
      {hasDot && (
        <span
          className={cn('size-1.5 flex-none rounded-full bg-current', TONE_DOT_CLASSES[tone])}
        />
      )}
      {label}
    </span>
  )
}
