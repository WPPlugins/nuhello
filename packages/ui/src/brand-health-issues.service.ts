import type { IBrandHealthCheckTotals, IBrandHealthIssue } from '@plugins/types/brand-health'
import { BrandHealthIssueSeverity } from '@plugins/types/brand-health.enums'

import type {
  IBrandHealthIssueFilterState,
  IBrandHealthSortOption,
} from './brand-health-issues.interfaces'
import { BrandHealthIssueSeverityFilter, BrandHealthIssueSort } from './brand-health-issues.enums'

export const AUDIT_CATEGORY_ALL = 'all'

export const AUDIT_CATEGORY_OPTIONS = ['SEO', 'Performance', 'Accessibility', 'Security']

export const AUDIT_SORT_OPTIONS: IBrandHealthSortOption[] = [
  { value: BrandHealthIssueSort.Impact, label: 'Highest impact' },
  { value: BrandHealthIssueSort.Severity, label: 'Most severe' },
  { value: BrandHealthIssueSort.Category, label: 'Category' },
]

const SEVERITY_RANK: Record<BrandHealthIssueSeverity, number> = {
  [BrandHealthIssueSeverity.Failed]: 0,
  [BrandHealthIssueSeverity.Warning]: 1,
  [BrandHealthIssueSeverity.Passed]: 2,
}

export function buildSeverityChips(totals: IBrandHealthCheckTotals) {
  return [
    {
      filter: BrandHealthIssueSeverityFilter.All,
      label: 'All',
      count: totals.failed + totals.warnings,
    },
    { filter: BrandHealthIssueSeverityFilter.Failed, label: 'Failing', count: totals.failed },
    { filter: BrandHealthIssueSeverityFilter.Warning, label: 'Warnings', count: totals.warnings },
    { filter: BrandHealthIssueSeverityFilter.Passed, label: 'Passing', count: totals.passed },
  ]
}

interface IFilterAuditIssuesPayload {
  issues: IBrandHealthIssue[]
  filter: IBrandHealthIssueFilterState
}

function matchesSeverity(payload: IFilterAuditIssuesPayload & { issue: IBrandHealthIssue }) {
  if (payload.filter.severity === BrandHealthIssueSeverityFilter.All) {
    return payload.issue.severity !== BrandHealthIssueSeverity.Passed
  }
  return String(payload.issue.severity) === String(payload.filter.severity)
}

interface ICompareAuditIssuesPayload {
  a: IBrandHealthIssue
  b: IBrandHealthIssue
  sort: BrandHealthIssueSort
}

function compareAuditIssues(payload: ICompareAuditIssuesPayload) {
  const { a, b, sort } = payload
  if (sort === BrandHealthIssueSort.Severity) {
    return SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity] || b.impact - a.impact
  }
  if (sort === BrandHealthIssueSort.Category) {
    return a.tag.localeCompare(b.tag) || b.impact - a.impact
  }
  return b.impact - a.impact || SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity]
}

export function filterAuditIssues(payload: IFilterAuditIssuesPayload) {
  const query = payload.filter.query.trim().toLowerCase()

  const rows = payload.issues.filter((issue) => {
    if (!matchesSeverity({ ...payload, issue })) {
      return false
    }
    if (payload.filter.category !== AUDIT_CATEGORY_ALL && issue.tag !== payload.filter.category) {
      return false
    }
    return query === '' || `${issue.title} ${issue.detail}`.toLowerCase().includes(query)
  })

  return rows.sort((a, b) => compareAuditIssues({ a, b, sort: payload.filter.sort }))
}
