import type { IBrandHealthScore } from '@plugins/types/brand-health'
import { Surface } from './surface'

import type { ReactNode } from 'react'
import { scoreColor } from './brand-health-score.service'

interface IBrandHealthScoreHeroProps {
  score: IBrandHealthScore
  action?: ReactNode
}

const RADIUS = 34
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const PASSED_COLOR = '#4fb848'
const WARNING_COLOR = '#e08a1e'
const FAILED_COLOR = '#e04b4b'

function toPills(score: IBrandHealthScore) {
  return [
    { label: 'passed', value: score.totals.passed, color: PASSED_COLOR },
    { label: 'warnings', value: score.totals.warnings, color: WARNING_COLOR },
    { label: 'failed', value: score.totals.failed, color: FAILED_COLOR },
  ]
}

export function BrandHealthScoreHero({ score, action }: IBrandHealthScoreHeroProps) {
  return (
    <Surface className="flex flex-wrap items-center gap-4 p-5 sm:gap-6">
      <div className="relative h-[86px] w-[86px] shrink-0">
        <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
          <circle
            cx="40"
            cy="40"
            r={RADIUS}
            fill="none"
            stroke="var(--color-track)"
            strokeWidth="7"
          />
          <circle
            cx="40"
            cy="40"
            r={RADIUS}
            fill="none"
            stroke={scoreColor(score.score)}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={`${(score.score / 100) * CIRCUMFERENCE} ${CIRCUMFERENCE}`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[22px] font-bold leading-none tabular-nums">{score.score}</span>
          <span className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-faint">
            {score.grade}
          </span>
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-bold">{score.domain}</p>
        <p className="mt-1 text-[11.5px] text-muted">
          {`Overall brand score · last audit ${score.lastAuditedOn ?? 'never'} · ${score.totalChecks} checks`}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {toPills(score).map((pill) => (
            <span
              key={pill.label}
              className="inline-flex items-center gap-1.5 rounded-full border border-hair px-2.5 py-1 text-[11px] font-semibold text-ink-2"
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: pill.color }} />
              <span className="tabular-nums">{pill.value}</span>
              {pill.label}
            </span>
          ))}
        </div>
      </div>

      <div className="flex max-w-[220px] shrink-0 flex-col items-end gap-3">
        <p className="text-right text-[11.5px] leading-relaxed text-muted">
          {score.verdictLead}
          <b className="font-bold text-ink">{score.verdictStrong}</b>
          {score.verdictTail}
        </p>
        {action}
      </div>
    </Surface>
  )
}
