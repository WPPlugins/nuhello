import type {
  BrandHealthIssueSeverityFilter,
  BrandHealthIssueSort,
} from './brand-health-issues.enums'

export interface IBrandHealthIssueFilterState {
  query: string
  severity: BrandHealthIssueSeverityFilter
  category: string
  sort: BrandHealthIssueSort
}

export interface IBrandHealthSeverityChip {
  filter: BrandHealthIssueSeverityFilter
  label: string
  count: number
}

export interface IBrandHealthSortOption {
  value: BrandHealthIssueSort
  label: string
}
