import type { IReportStatusSlice } from '@plugins/types/reports'

import { toTrafficSourceRows } from './report-chart.service'
import { SectionLabel } from './section-label'
import { Surface } from './surface'
import { SurfaceTone } from './ui.interfaces'

interface ITrafficSourcesPanelProps {
  sources: readonly IReportStatusSlice[] | null
  isLoading: boolean
  isError: boolean
  onRetry: () => void
}

const EMPTY_MESSAGE = 'No referrers recorded in the last 30 days.'
const ERROR_MESSAGE = 'Could not load traffic sources.'
const SKELETON_ROW_COUNT = 5
const PANEL_TITLE = 'Traffic sources'

export function TrafficSourcesPanel({
  sources,
  isLoading,
  isError,
  onRetry,
}: ITrafficSourcesPanelProps) {
  const rows = sources === null ? [] : toTrafficSourceRows(sources)

  return (
    <Surface tone={SurfaceTone.Sunk} className="p-5">
      <SectionLabel className="mb-4">{PANEL_TITLE}</SectionLabel>

      {isLoading && (
        <ul className="flex animate-pulse flex-col gap-2.5">
          {Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
            <li key={index} className="h-4 rounded-full bg-white" />
          ))}
        </ul>
      )}

      {!isLoading && isError && (
        <p className="py-8 text-center text-[13px] text-crit">
          {ERROR_MESSAGE}{' '}
          <button type="button" onClick={onRetry} className="font-semibold underline">
            Try again
          </button>
        </p>
      )}

      {!isLoading && !isError && rows.length === 0 && (
        <p className="py-8 text-center text-[13px] text-muted">{EMPTY_MESSAGE}</p>
      )}

      {!isLoading && !isError && rows.length > 0 && (
        <ul className="flex flex-col gap-2.5">
          {rows.map((row) => (
            <li key={row.key} className="flex items-center gap-2.5 text-[12px]">
              <span className="min-w-0 flex-1 truncate text-ink-2">{row.label}</span>
              <span className="h-1.5 w-[90px] shrink-0 overflow-hidden rounded-full bg-track-2">
                <span
                  className="block h-full rounded-full bg-brand/70"
                  style={{ width: `${String(row.percentage)}%` }}
                />
              </span>
              <span className="w-10 shrink-0 text-right font-semibold tabular-nums">
                {row.value}
              </span>
            </li>
          ))}
        </ul>
      )}
    </Surface>
  )
}
