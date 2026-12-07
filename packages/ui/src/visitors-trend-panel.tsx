import type { IReportChart } from '@plugins/types/reports'

import { chartHasData, toChartBars } from './report-chart.service'
import { SectionLabel } from './section-label'
import { Surface } from './surface'
import { SurfaceTone } from './ui.interfaces'

interface IVisitorsTrendPanelProps {
  chart: IReportChart | null
  isLoading: boolean
  isError: boolean
  onRetry: () => void
}

const EMPTY_MESSAGE = 'Visitor trends appear once the widget is live on your site.'
const ERROR_MESSAGE = 'Could not load visitor trends.'
const SKELETON_BAR_COUNT = 30
const PANEL_TITLE = 'Visitors'

export function VisitorsTrendPanel({
  chart,
  isLoading,
  isError,
  onRetry,
}: IVisitorsTrendPanelProps) {
  const bars = chart === null ? [] : toChartBars(chart)

  return (
    <Surface tone={SurfaceTone.Sunk} className="p-5">
      <SectionLabel>{PANEL_TITLE}</SectionLabel>

      {isLoading && (
        <div className="mt-4 flex h-[120px] animate-pulse items-end gap-[3px]">
          {Array.from({ length: SKELETON_BAR_COUNT }, (_, index) => (
            <span key={index} className="h-1/3 flex-1 rounded-t-[3px] bg-white" />
          ))}
        </div>
      )}

      {!isLoading && isError && (
        <p className="py-8 text-center text-[13px] text-crit">
          {ERROR_MESSAGE}{' '}
          <button type="button" onClick={onRetry} className="font-semibold underline">
            Try again
          </button>
        </p>
      )}

      {!isLoading && !isError && (chart === null || !chartHasData(chart)) && (
        <p className="py-8 text-center text-[13px] text-muted">{EMPTY_MESSAGE}</p>
      )}

      {!isLoading && !isError && chart !== null && chartHasData(chart) && (
        <>
          <div className="mt-4 flex h-[120px] items-end gap-[3px]">
            {bars.map((bar) => (
              <span
                key={bar.key}
                title={`${bar.label}: ${String(bar.value)}`}
                className="flex-1 rounded-t-[3px] bg-brand/70"
                style={{ height: `${String(bar.heightPercent)}%` }}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-[11px] text-muted">
            <span>{bars.at(0)?.label ?? ''}</span>
            <span>{bars.at(-1)?.label ?? ''}</span>
          </div>
        </>
      )}
    </Surface>
  )
}
