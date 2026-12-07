import { AlertTriangle, CheckCircle2, CircleAlert } from 'lucide-react'
import type { IBrandHealthIssue } from '@plugins/types/brand-health'
import { BrandHealthIssueSeverity } from '@plugins/types/brand-health.enums'
import { cn } from './cn'

interface IBrandHealthIssueRowProps {
  issue: IBrandHealthIssue
  onFix: (issueId: string) => void
}

const SEVERITY_ICONS = {
  [BrandHealthIssueSeverity.Failed]: CircleAlert,
  [BrandHealthIssueSeverity.Warning]: AlertTriangle,
  [BrandHealthIssueSeverity.Passed]: CheckCircle2,
}

const SEVERITY_CLASSES: Record<BrandHealthIssueSeverity, string> = {
  [BrandHealthIssueSeverity.Failed]: 'bg-crit-bg text-crit',
  [BrandHealthIssueSeverity.Warning]: 'bg-warn-bg text-warn',
  [BrandHealthIssueSeverity.Passed]: 'bg-ok-bg text-ok',
}

export function BrandHealthIssueRow({ issue, onFix }: IBrandHealthIssueRowProps) {
  const SeverityIcon = SEVERITY_ICONS[issue.severity]
  const canFix = issue.severity !== BrandHealthIssueSeverity.Passed && issue.hasFix

  return (
    <div className="flex items-start gap-3 border-b border-hair-2 px-5 py-3 last:border-b-0">
      <span
        className={cn(
          'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded',
          SEVERITY_CLASSES[issue.severity],
        )}
      >
        <SeverityIcon className="h-3.5 w-3.5" />
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-[12.5px] font-semibold">{issue.title}</p>
        <p className="mt-0.5 text-[11px] text-muted">{issue.detail}</p>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <span className="rounded bg-hair-2 px-1.5 py-0.5 text-[10px] font-bold text-ink-2">
          {issue.tag}
        </span>
        {canFix && (
          <button
            type="button"
            onClick={() => onFix(issue.id)}
            className="text-[11px] font-bold text-brand hover:underline"
          >
            Fix →
          </button>
        )}
      </div>
    </div>
  )
}
