import type { IBrandHealthIssue } from '@plugins/types/brand-health'
import { Surface } from './surface'

import { BrandHealthIssueRow } from './brand-health-issue-row'

interface IBrandHealthPriorityIssuesProps {
  issues: IBrandHealthIssue[]
  totalIssues: number
  onFix: (issueId: string) => void
  onViewAll: () => void
}

export function BrandHealthPriorityIssues({
  issues,
  totalIssues,
  onFix,
  onViewAll,
}: IBrandHealthPriorityIssuesProps) {
  return (
    <Surface className="flex flex-col overflow-hidden">
      <div className="border-b border-hair-2 p-5 pb-3.5">
        <h2 className="text-sm font-semibold">
          Priority issues <span className="font-normal text-faint">({totalIssues})</span>
        </h2>
        <p className="mt-1 text-[11px] text-muted">
          Fix these to lift your score — highest impact first.
        </p>
      </div>

      {issues.map((issue) => (
        <BrandHealthIssueRow key={issue.id} issue={issue} onFix={onFix} />
      ))}

      <button
        type="button"
        onClick={onViewAll}
        className="border-t border-hair-2 px-5 py-3 text-left text-[11.5px] font-bold text-brand hover:underline"
      >
        {`View all ${totalIssues} issues →`}
      </button>
    </Surface>
  )
}
