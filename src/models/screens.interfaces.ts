export enum IssueSeverity {
  High = 'high',
  Medium = 'medium',
  Low = 'low',
}

export enum ThemeSentiment {
  Positive = 'positive',
  Neutral = 'neutral',
  Negative = 'negative',
}

export enum InboxScope {
  Tickets = 'tickets',
  Conversations = 'conversations',
  Leads = 'leads',
}

export enum RoadmapStatus {
  Active = 'active',
  Planned = 'planned',
}

export interface IPriorityIssue {
  id: string
  severity: IssueSeverity
  title: string
  description: string
}

export interface IVocTheme {
  id: string
  label: string
  detail: string
  sentiment: ThemeSentiment
}

export interface IAttentionItem {
  id: string
  subject: string
  detail: string
  isUrgent: boolean
}

export interface IRoadmapItem {
  id: string
  title: string
  status: RoadmapStatus
  votes: number
}

export interface IInboxScopeTab {
  scope: InboxScope
  label: string
  count: string
}

export interface IReleaseNote {
  summary: string
  scheduledFor: string
}
