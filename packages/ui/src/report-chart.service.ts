import type { IReportChart, IReportStatusSlice } from '@plugins/types/reports'

import type { IChartBar, ITrafficSourceRow } from './screen.interfaces'

const NOTHING = 0
const FULL_PERCENT = 100
const MIN_BAR_PERCENT = 4
const DIRECT_SOURCE_LABEL = 'Direct'

function heightPercent(payload: { value: number; peak: number }) {
  if (payload.peak <= NOTHING) {
    return MIN_BAR_PERCENT
  }
  return Math.max(MIN_BAR_PERCENT, Math.round((payload.value / payload.peak) * FULL_PERCENT))
}

export function toChartBars(chart: IReportChart) {
  const peak = chart.data.reduce((highest, value) => Math.max(highest, value), NOTHING)

  return chart.data.map(
    (value, index) =>
      ({
        key: `${chart.categories[index] ?? String(index)}-${String(index)}`,
        label: chart.categories[index] ?? '',
        value,
        heightPercent: heightPercent({ value, peak }),
      }) satisfies IChartBar,
  )
}

export function chartHasData(chart: IReportChart) {
  return chart.data.some((value) => value > NOTHING)
}

export function toTrafficSourceRows(slices: readonly IReportStatusSlice[]) {
  return slices.map(
    (slice) =>
      ({
        key: slice.label === '' ? DIRECT_SOURCE_LABEL : slice.label,
        label: slice.label === '' ? DIRECT_SOURCE_LABEL : slice.label,
        value: slice.value,
        percentage: slice.percentage,
      }) satisfies ITrafficSourceRow,
  )
}
