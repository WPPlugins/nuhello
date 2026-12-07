import type { ReactNode } from 'react'

import { cn } from './cn'
import { Tone } from './ui.interfaces'

interface INoteProps {
  children: ReactNode
  tone?: Tone
  className?: string
}

const TONE_CLASSES: Record<Tone, string> = {
  [Tone.Neutral]: 'bg-hair-2 text-ink-2',
  [Tone.Ok]: 'bg-ok-bg text-ok',
  [Tone.Warn]: 'bg-warn-bg text-warn',
  [Tone.Critical]: 'bg-crit-bg text-crit',
  [Tone.Info]: 'bg-info-bg text-info',
  [Tone.Brand]: 'bg-brand-50 text-brand',
}

const TONE_GLYPHS: Record<Tone, string> = {
  [Tone.Neutral]: 'i',
  [Tone.Ok]: '✓',
  [Tone.Warn]: '!',
  [Tone.Critical]: '!',
  [Tone.Info]: 'i',
  [Tone.Brand]: 'i',
}

export function Note({ children, tone = Tone.Info, className }: INoteProps) {
  return (
    <div
      className={cn(
        'flex gap-2.5 rounded-box px-4 py-3.5 text-[13px]',
        TONE_CLASSES[tone],
        className,
      )}
    >
      <span aria-hidden="true" className="mt-px flex-none font-extrabold">
        {TONE_GLYPHS[tone]}
      </span>
      <span>{children}</span>
    </div>
  )
}
