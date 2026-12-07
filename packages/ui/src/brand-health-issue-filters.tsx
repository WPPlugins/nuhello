import { cn } from './cn'

import type {
  IBrandHealthIssueFilterState,
  IBrandHealthSeverityChip,
} from './brand-health-issues.interfaces'
import { BrandHealthIssueSort } from './brand-health-issues.enums'
import {
  AUDIT_CATEGORY_ALL,
  AUDIT_CATEGORY_OPTIONS,
  AUDIT_SORT_OPTIONS,
} from './brand-health-issues.service'

interface IBrandHealthIssueFiltersProps {
  filter: IBrandHealthIssueFilterState
  chips: IBrandHealthSeverityChip[]
  onChange: (filter: IBrandHealthIssueFilterState) => void
}

const SELECT_CLASSES =
  'h-9 min-w-0 rounded-control-sm border border-hair bg-white px-2.5 text-xs font-semibold'

function isBrandHealthIssueSort(value: string): value is BrandHealthIssueSort {
  return Object.values(BrandHealthIssueSort).some((sort) => sort === value)
}

export function BrandHealthIssueFilters({
  filter,
  chips,
  onChange,
}: IBrandHealthIssueFiltersProps) {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-wrap gap-1.5">
        {chips.map((chip) => (
          <button
            key={chip.filter}
            type="button"
            onClick={() => onChange({ ...filter, severity: chip.filter })}
            className={cn(
              'rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors',
              filter.severity === chip.filter
                ? 'border-brand bg-brand text-brand-foreground'
                : 'border-hair bg-white hover:bg-sunk',
            )}
          >
            {`${chip.label} ${chip.count}`}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <input
          type="search"
          value={filter.query}
          onChange={(event) => onChange({ ...filter, query: event.target.value })}
          placeholder="Search checks"
          className="h-9 min-w-[180px] flex-1 rounded-control-sm border border-hair bg-white px-3 text-xs"
        />

        <select
          value={filter.category}
          onChange={(event) => onChange({ ...filter, category: event.target.value })}
          className={SELECT_CLASSES}
        >
          <option value={AUDIT_CATEGORY_ALL}>All categories</option>
          {AUDIT_CATEGORY_OPTIONS.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          value={filter.sort}
          onChange={(event) => {
            const nextSort = event.target.value
            if (!isBrandHealthIssueSort(nextSort)) {
              return
            }
            onChange({ ...filter, sort: nextSort })
          }}
          className={SELECT_CLASSES}
        >
          {AUDIT_SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
