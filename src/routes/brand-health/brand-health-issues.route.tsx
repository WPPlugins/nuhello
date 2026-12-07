import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { NavLink } from 'react-router'
import { Surface } from '@plugins/ui/surface'

import { BrandHealthAuditSummaryStrip } from '@plugins/ui/brand-health-audit-summary-strip'
import { BrandHealthFixDrawer } from '@/components/brand-health-fix-drawer'
import { BrandHealthIssueFilters } from '@plugins/ui/brand-health-issue-filters'
import { BrandHealthIssueRow } from '@plugins/ui/brand-health-issue-row'
import type { IBrandHealthIssueFilterState } from '@plugins/ui/brand-health-issues.interfaces'
import {
  BrandHealthIssueSeverityFilter,
  BrandHealthIssueSort,
} from '@plugins/ui/brand-health-issues.enums'
import {
  AUDIT_CATEGORY_ALL,
  buildSeverityChips,
  filterAuditIssues,
} from '@plugins/ui/brand-health-issues.service'
import { InlineRetryNote } from '@/components/inline-retry-note'
import {
  useBrandHealthIssuesQuery,
  useBrandHealthOverviewQuery,
} from '@/hooks/use-brand-health.query'
import { useSessionStore } from '@/stores/session.store'

const INITIAL_FILTER: IBrandHealthIssueFilterState = {
  query: '',
  severity: BrandHealthIssueSeverityFilter.All,
  category: AUDIT_CATEGORY_ALL,
  sort: BrandHealthIssueSort.Impact,
}

export function BrandHealthIssuesRoute() {
  const botId = useSessionStore((state) => state.botId)
  const [filter, setFilter] = useState(INITIAL_FILTER)
  const [activeIssueId, setActiveIssueId] = useState('')

  const { data, isLoading, isError, refetch } = useBrandHealthIssuesQuery()
  const overviewQuery = useBrandHealthOverviewQuery()

  if (isLoading) {
    return <div className="nh-skeleton h-96 rounded-box" />
  }

  if (isError || data === undefined) {
    return <InlineRetryNote message="Could not load the audit." onRetry={() => void refetch()} />
  }

  const rows = filterAuditIssues({ issues: data.issues, filter })
  const score = overviewQuery.data?.score ?? null

  return (
    <div className="flex flex-col gap-4">
      <div>
        <NavLink
          to="/brand-health"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Brand health
        </NavLink>
        <h2 className="mt-2 text-lg font-bold">All issues</h2>
        <p className="mt-0.5 text-[12.5px] text-muted">
          Every check we ran, ordered by how much fixing it lifts your score.
        </p>
      </div>

      {score !== null && <BrandHealthAuditSummaryStrip score={score} />}

      <BrandHealthIssueFilters
        filter={filter}
        chips={buildSeverityChips(data.totals)}
        onChange={setFilter}
      />

      <Surface className="overflow-hidden">
        {rows.length === 0 ? (
          <p className="px-5 py-8 text-center text-[12.5px] text-muted">
            No checks match these filters.
          </p>
        ) : (
          rows.map((issue) => (
            <BrandHealthIssueRow key={issue.id} issue={issue} onFix={setActiveIssueId} />
          ))
        )}
      </Surface>

      {activeIssueId !== '' && (
        <BrandHealthFixDrawer
          botId={botId}
          issueId={activeIssueId}
          onClose={() => setActiveIssueId('')}
        />
      )}
    </div>
  )
}
