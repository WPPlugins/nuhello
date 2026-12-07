import type { IBrandHealthScore } from '@plugins/types/brand-health'
import { Surface } from './surface'
import { SurfaceTone } from './ui.interfaces'

interface IBrandHealthAuditSummaryStripProps {
  score: IBrandHealthScore
}

const FAILED_COLOR = '#e04b4b'
const WARNING_COLOR = '#e08a1e'
const PASSED_COLOR = '#4fb848'

function toTallies(score: IBrandHealthScore) {
  return [
    { key: 'failed', label: 'failed', value: score.totals.failed, color: FAILED_COLOR },
    { key: 'warnings', label: 'warnings', value: score.totals.warnings, color: WARNING_COLOR },
    { key: 'passed', label: 'passed', value: score.totals.passed, color: PASSED_COLOR },
  ]
}

export function BrandHealthAuditSummaryStrip({ score }: IBrandHealthAuditSummaryStripProps) {
  return (
    <Surface
      tone={SurfaceTone.Sunk}
      className="flex flex-col gap-2.5 px-4 py-3 sm:flex-row sm:flex-wrap sm:items-center"
    >
      <div className="min-w-0 sm:mr-1">
        <p className="text-[13px] font-semibold">{`${score.totalChecks} checks run`}</p>
        <p className="mt-0.5 text-[11px] text-muted">
          {`Last audit ${score.lastAuditedOn ?? 'never'} · ${score.domain}`}
        </p>
      </div>

      <span className="hidden flex-1 sm:block" />

      <div className="flex flex-wrap gap-2">
        {toTallies(score).map((tally) => (
          <span
            key={tally.key}
            className="inline-flex items-center gap-1.5 rounded-control-sm border border-hair bg-white px-2.5 py-1.5 text-[12.5px] font-extrabold tabular-nums"
          >
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: tally.color }} />
            {tally.value}
            <span className="font-semibold text-muted">{tally.label}</span>
          </span>
        ))}
      </div>
    </Surface>
  )
}
