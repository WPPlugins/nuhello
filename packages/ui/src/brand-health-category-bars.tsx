import type { IBrandHealthCategoryScore } from '@plugins/types/brand-health'
import { Surface } from './surface'

import {
  SCORE_FAIR_THRESHOLD,
  SCORE_GOOD_THRESHOLD,
  scoreColor,
} from './brand-health-score.service'

interface IBrandHealthCategoryBarsProps {
  categories: IBrandHealthCategoryScore[]
}

export function BrandHealthCategoryBars({ categories }: IBrandHealthCategoryBarsProps) {
  return (
    <Surface className="p-5">
      <h2 className="text-sm font-semibold">Category health</h2>
      <p className="mt-1 text-[11px] text-muted">
        {`Green ≥ ${SCORE_GOOD_THRESHOLD} · amber ${SCORE_FAIR_THRESHOLD}–${SCORE_GOOD_THRESHOLD - 1} · red < ${SCORE_FAIR_THRESHOLD}`}
      </p>

      <div className="mt-4 flex flex-col gap-3">
        {categories.map((category) => (
          <div key={category.name} className="flex items-center gap-3">
            <span className="w-[92px] shrink-0 truncate text-[12.5px] font-medium text-ink-2">
              {category.name}
            </span>

            <div className="h-2 flex-1 overflow-hidden rounded-full bg-track">
              <span
                className="block h-full rounded-full"
                style={{
                  width: `${category.score}%`,
                  backgroundColor: scoreColor(category.score),
                }}
              />
            </div>

            <span className="w-7 shrink-0 text-right text-[13px] font-bold tabular-nums">
              {category.score}
            </span>
          </div>
        ))}
      </div>
    </Surface>
  )
}
