import type { VocDominantSentiment, VocHealthGrade, VocTrendDirection } from './voc.enums'

export interface IVocThemeSplit {
  positivePct: number
  negativePct: number
  mixedPct: number
  positiveCount: number
  negativeCount: number
  mixedCount: number
  themeCount: number
  signalCount: number
}

export interface IVocScorecard {
  positivePct: number
  negativePct: number
  totalPosts: number
  trendDirection: string
  summaryText: string | null
  avgResolutionHours: number | null
  churnRiskScore: number | null
  periodStart: string | null
  periodEnd: string | null
}

export interface IVocWeightedTheme {
  themeId: string
  name: string
  description: string
  volumeCount: number
  weightPct: number
  dominantSentiment: string
  topKeywords: string[]
}

export interface IVocOverview {
  scorecard: IVocScorecard | null
  themes: IVocWeightedTheme[]
  themeSplit: IVocThemeSplit | null
  analysisStatus: string
  dataCollectionStatus: string
  lastUpdatedAt: string | null
  totalPosts: number
  sourceMix: Record<string, number>
  topKeywords: string[]
  summaryText: string | null
}

export interface IVocSourceShare {
  key: string
  label: string
  count: number
  share: number
}

export interface IVocTopTheme {
  id: string
  name: string
  volumeCount: number
  dominantSentiment: VocDominantSentiment
}

export interface IVocSummary {
  sentiment: number | null
  healthScore: number | null
  healthGrade: VocHealthGrade | null
  trendDirection: VocTrendDirection
  totalPosts: number
  lastUpdatedAt: string | null
  topTheme: IVocTopTheme | null
}

export interface IVocTheme {
  id: string
  label: string
  volume: number
  sentiment: 'positive' | 'neutral' | 'negative'
}

export interface IVocRoadmapItem {
  id: string
  title: string
  status: 'planned' | 'in_progress' | 'shipped'
  voteCount: number
}
