import { useState } from 'react'
import type { IVocWeightedTheme } from '@plugins/types/voc'

import { cn } from './cn'
import { VocThemeCard } from './voc-theme-card'
import { VocThemeStatus, themeStatusOf, toneOf } from './voc.service'

interface IVocWeightedThemesProps {
  themes: IVocWeightedTheme[]
  previewLimit: number
}

const ALL_FILTER = 'All'
const FILTERS = [ALL_FILTER, VocThemeStatus.NeedsAction, VocThemeStatus.Strength]

export function VocWeightedThemes({ themes, previewLimit }: IVocWeightedThemesProps) {
  const [activeFilter, setActiveFilter] = useState<string>(ALL_FILTER)

  const filtered =
    activeFilter === ALL_FILTER
      ? themes
      : themes.filter((theme) => themeStatusOf(toneOf(theme.dominantSentiment)) === activeFilter)
  const visible = filtered.slice(0, previewLimit)

  return (
    <div className="rounded-[14px] border border-hair p-4">
      <div className="mb-[3px] flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold">What matters most</h2>
        <div className="flex items-center gap-1 rounded-lg bg-hair-2 p-0.5">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={cn(
                'rounded-md px-2 py-1 text-[11px] font-semibold transition-colors',
                activeFilter === filter
                  ? 'bg-white text-ink shadow-sm'
                  : 'text-muted hover:text-ink',
              )}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <p className="mb-[13px] text-[11.5px] leading-[1.4] text-muted">
        Ranked by impact on your customers — regardless of where it came from.
      </p>

      {themes.length === 0 && (
        <p className="py-2 text-xs text-faint">
          No themes detected yet. Run an analysis to generate themes.
        </p>
      )}

      {themes.length > 0 && visible.length === 0 && (
        <p className="py-2 text-xs text-faint">No themes in this group yet.</p>
      )}

      {visible.length > 0 && (
        <div className="flex flex-col">
          {visible.map((theme, index) => (
            <VocThemeCard key={theme.themeId} theme={theme} rank={index + 1} />
          ))}
        </div>
      )}

      {filtered.length > previewLimit && (
        <p className="mt-3 border-t border-hair-2 pt-3 text-center text-[11.5px] text-muted">
          {`Showing ${previewLimit} of ${filtered.length} themes`}
        </p>
      )}
    </div>
  )
}
