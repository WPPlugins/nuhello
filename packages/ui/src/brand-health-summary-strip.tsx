import type { IBrandHealthSummary } from '@plugins/types/brand-health'

import { ScoreCard } from './score-card'
import { SectionLabel } from './section-label'
import { Surface } from './surface'
import { SurfaceTone } from './ui.interfaces'

interface IBrandHealthSummaryStripProps {
  summary: IBrandHealthSummary | null
  isLoading: boolean
  isError: boolean
  onRetry: () => void
}

const PANEL_TITLE = 'Brand health'
const SKELETON_CARD_COUNT = 4
const GRID_CLASSES = 'grid grid-cols-2 gap-3 lg:grid-cols-4'
const EMPTY_MESSAGE = 'No brand health audit has run for this site yet.'
const ERROR_MESSAGE = 'Could not load brand health.'
const NO_AUDIT_CAPTION = 'No audit yet'

function captionFor(summary: IBrandHealthSummary | null) {
  if (summary === null || summary.grade === null) {
    return NO_AUDIT_CAPTION
  }
  return summary.lastAuditedOn === null
    ? `grade ${summary.grade}`
    : `grade ${summary.grade} · audited ${summary.lastAuditedOn}`
}

export function BrandHealthSummaryStrip({
  summary,
  isLoading,
  isError,
  onRetry,
}: IBrandHealthSummaryStripProps) {
  const categories = summary?.categories ?? []

  return (
    <Surface tone={SurfaceTone.Sunk} className="p-5">
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <SectionLabel>{PANEL_TITLE}</SectionLabel>
        <span className="text-[11.5px] text-muted">{isLoading ? ' ' : captionFor(summary)}</span>
      </div>

      {isLoading && (
        <div className={`${GRID_CLASSES} animate-pulse`}>
          {Array.from({ length: SKELETON_CARD_COUNT }, (_, index) => (
            <div key={index} className="h-[76px] rounded-box bg-white" />
          ))}
        </div>
      )}

      {!isLoading && isError && (
        <p className="text-[12.5px] text-crit">
          {ERROR_MESSAGE}{' '}
          <button type="button" onClick={onRetry} className="font-semibold underline">
            Try again
          </button>
        </p>
      )}

      {!isLoading && !isError && categories.length === 0 && (
        <p className="text-[12.5px] text-muted">{EMPTY_MESSAGE}</p>
      )}

      {!isLoading && !isError && categories.length > 0 && (
        <div className={GRID_CLASSES}>
          {categories.map((category) => (
            <ScoreCard
              key={category.name}
              category={{ key: category.name, label: category.name, score: category.score }}
              className="bg-white"
            />
          ))}
        </div>
      )}
    </Surface>
  )
}
