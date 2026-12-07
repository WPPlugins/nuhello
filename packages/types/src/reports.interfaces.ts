import type { ReportDataState } from './reports.enums'

export interface IReportStatusSlice {
  label: string
  value: number
  percentage: number
}

export interface IReportChart {
  categories: string[]
  data: number[]
}

export interface ITicketsMetrics {
  totalTickets: number
  openTickets: number
  resolvedTickets: number
  avgResponseTimeMinutes: number
}

export interface IConversationsMetrics {
  totalConversations: number
  totalMessages: number
  avgDurationSeconds: number
  withAiSummary: number
}

export interface IConversationsReport {
  state: ReportDataState
  metrics: IConversationsMetrics
  chart: IReportChart
}

export interface ITicketsReport {
  state: ReportDataState
  metrics: ITicketsMetrics
  chart: IReportChart
  byStatus: IReportStatusSlice[]
}

export interface ITrafficMetrics {
  uniqueVisitors: number
  pageViews: number
  totalSessions: number
}

export interface ITrafficReport {
  state: ReportDataState
  metrics: ITrafficMetrics
  chart: IReportChart
  trafficSources: IReportStatusSlice[]
}
