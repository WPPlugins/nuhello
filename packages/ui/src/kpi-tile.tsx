import { cn } from './cn'
import { Tone } from './ui.interfaces'

import type { IStatTile } from './screen.interfaces'

interface IKpiTileProps {
  tile: IStatTile
}

const SURFACE_CLASSES: Record<Tone, string> = {
  [Tone.Neutral]: 'bg-sunk',
  [Tone.Ok]: 'bg-ok-bg',
  [Tone.Warn]: 'bg-warn-bg',
  [Tone.Critical]: 'bg-crit-bg',
  [Tone.Info]: 'bg-info-bg',
  [Tone.Brand]: 'bg-brand-100',
}

const ACCENT_CLASSES: Record<Tone, string> = {
  [Tone.Neutral]: 'text-ink',
  [Tone.Ok]: 'text-ok',
  [Tone.Warn]: 'text-warn',
  [Tone.Critical]: 'text-crit',
  [Tone.Info]: 'text-info',
  [Tone.Brand]: 'text-brand',
}

const LABEL_CLASSES: Record<Tone, string> = {
  [Tone.Neutral]: 'text-faint',
  [Tone.Ok]: 'text-ok/70',
  [Tone.Warn]: 'text-warn/70',
  [Tone.Critical]: 'text-crit/70',
  [Tone.Info]: 'text-info/70',
  [Tone.Brand]: 'text-brand/70',
}

export function KpiTile({ tile }: IKpiTileProps) {
  const tone = tile.isEmpty ? Tone.Neutral : (tile.tone ?? Tone.Neutral)

  return (
    <div className={cn('rounded-box p-4 transition-colors', SURFACE_CLASSES[tone])}>
      <div
        className={cn('text-[11px] font-semibold uppercase tracking-[0.4px]', LABEL_CLASSES[tone])}
      >
        {tile.label}
      </div>
      <div
        className={cn(
          'mt-2 text-[28px] font-bold leading-[1.1] tracking-[-1.2px] tabular-nums',
          tile.isEmpty ? 'text-faint' : ACCENT_CLASSES[tone],
        )}
      >
        {tile.value}
      </div>
      <div className="mt-1 text-xs text-muted">{tile.hint}</div>
    </div>
  )
}
