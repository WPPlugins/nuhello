import type { BrandHealthFixKind, BrandHealthIssueSeverity } from './brand-health.enums'

export interface IBrandHealthCheckTotals {
  passed: number
  warnings: number
  failed: number
}

export interface IBrandHealthScore {
  domain: string
  score: number
  grade: string
  lastAuditedOn: string | null
  totalChecks: number
  totals: IBrandHealthCheckTotals
  verdictLead: string
  verdictStrong: string
  verdictTail: string
}

export interface IBrandHealthCategoryScore {
  name: string
  score: number
}

export interface IBrandHealthIssue {
  id: string
  title: string
  detail: string
  tag: string
  severity: BrandHealthIssueSeverity
  impact: number
  hasFix: boolean
}

export interface IBrandHealthReputationRow {
  platform: string
  dotColor: string
  rating: number
  reviewCount: number
}

export interface IBrandHealthCompetitor {
  name: string
  score: number
  isYou: boolean
}

export interface IBrandHealthOverview {
  score: IBrandHealthScore | null
  categories: IBrandHealthCategoryScore[]
  priorityIssues: IBrandHealthIssue[]
  totalIssues: number
  reputation: IBrandHealthReputationRow[]
  reputationConnected: boolean
  competitors: IBrandHealthCompetitor[]
  auditStatus: string
}

export interface IBrandHealthIssueList {
  totals: IBrandHealthCheckTotals
  issues: IBrandHealthIssue[]
}

export interface IBrandHealthSummary {
  score: number | null
  grade: string | null
  domain: string | null
  lastAuditedOn: string | null
  auditStatus: string | null
  weakest: IBrandHealthCategoryScore | null
  categories: IBrandHealthCategoryScore[]
}

export interface IBrandHealthFixPayload {
  botId: string
  issueId: string
}

export interface IBrandHealthFixImpact {
  fromScore: number
  toScore: number
  categoryLabel: string
  note: string
}

export interface IBrandHealthFixPage {
  path: string
  draft: string
}

export interface IBrandHealthFixAsset {
  name: string
  beforeSize: string
  afterSize: string
}

export interface IBrandHealthFixLink {
  sourcePath: string
  brokenTarget: string
  suggestedTarget: string
}

export interface IBrandHealthFix {
  issueId: string
  severity: BrandHealthIssueSeverity
  tag: string
  title: string
  subtitle: string
  why: string
  scope: string
  impact: IBrandHealthFixImpact
  kind: BrandHealthFixKind
  bodyTitle: string
  bodyHint: string
  steps?: string[]
  fileName?: string
  fileContent?: string
  pages?: IBrandHealthFixPage[]
  assets?: IBrandHealthFixAsset[]
  links?: IBrandHealthFixLink[]
}
