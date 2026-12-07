import { Meter } from './meter'
import { cn } from './cn'

import type { IScoreCategory } from './screen.interfaces'

const WARNING_THRESHOLD = 60

interface IScoreCardProps {
  category: IScoreCategory
  showIssueCount?: boolean
  className?: string
}

export function ScoreCard({ category, showIssueCount = false, className }: IScoreCardProps) {
  const isWarning = category.score < WARNING_THRESHOLD
  const footnote = showIssueCount ? `${category.issues ?? 0} issues` : 'Needs work'

  return (
    <div className={cn('rounded-box bg-sunk p-4', className)}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[13px] font-semibold text-ink-2">{category.label}</span>
        <span
          className={cn(
            'text-[22px] font-bold tracking-[-0.8px] tabular-nums',
            isWarning && 'text-warn',
          )}
        >
          {category.score}
        </span>
      </div>

      <Meter
        value={category.score}
        label={`${category.label} score`}
        isWarning={isWarning}
        className="mt-3"
      />

      {(showIssueCount || isWarning) && (
        <p
          className={cn('mt-2 text-[11.5px]', isWarning ? 'font-semibold text-warn' : 'text-muted')}
        >
          {footnote}
        </p>
      )}
    </div>
  )
}
