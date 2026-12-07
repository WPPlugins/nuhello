import type { IVocWeightedTheme } from '@plugins/types/voc'

import { themeStatusOf, toneColors, toneOf } from './voc.service'

interface IVocThemeCardProps {
  theme: IVocWeightedTheme
  rank: number
}

export function VocThemeCard({ theme, rank }: IVocThemeCardProps) {
  const tone = toneOf(theme.dominantSentiment)
  const colors = toneColors(tone)

  return (
    <div className="border-t border-hair-2 py-[13px] first:border-t-0 first:pt-0.5">
      <div className="flex items-center gap-[9px]">
        <span
          className="grid size-[19px] shrink-0 place-items-center rounded-md text-[10.5px] font-bold tabular-nums"
          style={{ backgroundColor: colors.badgeBg, color: colors.badgeText }}
        >
          {rank}
        </span>
        <span className="truncate text-[13px] font-semibold">{theme.name}</span>
        <span
          className="shrink-0 rounded-full px-1.5 py-[2px] text-[9.5px] font-bold uppercase tracking-[0.06em]"
          style={{ backgroundColor: colors.badgeBg, color: colors.badgeText }}
        >
          {themeStatusOf(tone)}
        </span>
        <span className="ml-auto whitespace-nowrap text-xs text-muted">
          weight <b className="font-semibold text-ink tabular-nums">{`${theme.weightPct}%`}</b>
        </span>
      </div>

      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-track-2">
        <span
          className="block h-full rounded-full"
          style={{ width: `${theme.weightPct}%`, backgroundColor: colors.bar }}
        />
      </div>

      <p className="mt-2 text-[11.5px] text-muted">{`${theme.volumeCount} signals`}</p>
    </div>
  )
}
