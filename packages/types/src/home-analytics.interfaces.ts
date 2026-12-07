export interface IHomePeriod {
  startDate: string
  endDate: string
}

export interface IHomeMetric {
  value: number
  previousPeriodValue: number
  changePct: number
  condition: string
  series: number[]
  seriesKind: string
}

export interface IHomeConversations {
  totalMessages: IHomeMetric
  messagesPerConversation: IHomeMetric
  period: IHomePeriod
  previousPeriod: IHomePeriod
  schemaVersion: number
}

export interface IHomeCustomers {
  visitors: IHomeMetric
  sessions: IHomeMetric
  bounceRate: IHomeMetric
  trackingType: string
  period: IHomePeriod
  previousPeriod: IHomePeriod
  schemaVersion: number
}

export interface IHomeSentimentCounts {
  positive: number
  neutral: number
  negative: number
}

export interface IHomeSentiment {
  sentimentScore: IHomeMetric
  counts: IHomeSentimentCounts
  messagesScored: number
  period: IHomePeriod
  previousPeriod: IHomePeriod
  schemaVersion: number
}

export interface IHomeInboxValue {
  value: number
}

export interface IHomeInbox {
  handoffRequested: IHomeInboxValue
  needsAttention: IHomeInboxValue
  unread: IHomeInboxValue
  needsReply: IHomeInboxValue
  schemaVersion: number
}

export interface IHomeUptimeStat {
  value: number
  previousValue: number
  change: number
  condition: string
}

export interface IHomeIncidents {
  value: number
  previousValue: number
  change: number
  changePct: number
  condition: string
}

export interface IHomeMonitors {
  totalMonitors: number
  healthyMonitors: number
  unhealthyMonitors: number
}

export interface IHomeUptime {
  uptime: IHomeUptimeStat
  incidents: IHomeIncidents
  monitors: IHomeMonitors
  period: IHomePeriod
  previousPeriod: IHomePeriod
  schemaVersion: number
}

export interface IHomeBrandMetric {
  value: number
  periodValue: number
  previousPeriodValue: number
  changePct: number
  condition: string
  series: number[]
  seriesKind: string
}

export interface IHomeBrandHealth {
  brandScore: IHomeBrandMetric
  brandPerformance: IHomeBrandMetric
  brandAccessibility: IHomeBrandMetric
  brandSecurity: IHomeBrandMetric
  period: IHomePeriod
  previousPeriod: IHomePeriod
  schemaVersion: number
}
