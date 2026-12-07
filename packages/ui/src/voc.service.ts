import type { IVocScorecard, IVocSourceShare } from '@plugins/types/voc'

export enum VocSentimentTone {
  Positive = 'positive',
  Mixed = 'mixed',
  Negative = 'negative',
  Neutral = 'neutral',
}

export enum VocThemeStatus {
  NeedsAction = 'Needs action',
  Watch = 'Watch',
  Strength = 'Strength',
}

export enum VocHealthGrade {
  Good = 'GOOD',
  Fair = 'FAIR',
  Poor = 'POOR',
}

interface IVocToneColors {
  bar: string
  badgeBg: string
  badgeText: string
}

const TONE_COLORS: Record<VocSentimentTone, IVocToneColors> = {
  [VocSentimentTone.Positive]: { bar: '#9ad187', badgeBg: '#eaf7e4', badgeText: '#3f9b2b' },
  [VocSentimentTone.Mixed]: { bar: '#eccd63', badgeBg: '#fbf3d9', badgeText: '#9a7a1c' },
  [VocSentimentTone.Negative]: { bar: '#ec988e', badgeBg: '#fdeeeb', badgeText: '#c5533f' },
  [VocSentimentTone.Neutral]: { bar: '#cbd0d6', badgeBg: '#f1f3f5', badgeText: '#6b7280' },
}

const THEME_STATUS: Record<VocSentimentTone, VocThemeStatus> = {
  [VocSentimentTone.Positive]: VocThemeStatus.Strength,
  [VocSentimentTone.Mixed]: VocThemeStatus.Watch,
  [VocSentimentTone.Negative]: VocThemeStatus.NeedsAction,
  [VocSentimentTone.Neutral]: VocThemeStatus.Watch,
}

const SOURCE_LABELS: Record<string, string> = {
  chat: 'Chatbot',
  feedback_page: 'Feedback pages',
  google: 'Google',
  trustpilot: 'Trustpilot',
  reddit: 'Reddit',
  hackernews: 'Hacker News',
  appstore: 'App Store',
  googleplay: 'Google Play',
}

const SOURCE_COLORS: Record<string, string> = {
  chat: '#49bc31',
  feedback_page: '#e08a1e',
  google: '#4f7cf0',
  trustpilot: '#00b67a',
  reddit: '#ff4500',
  hackernews: '#ff6600',
  appstore: '#0d96f6',
  googleplay: '#34a853',
}

const FULL_PCT = 100
const HEALTH_POSITIVE_WEIGHT = 100
const HEALTH_NEUTRAL_WEIGHT = 55
const GRADE_GOOD_THRESHOLD = 80
const GRADE_FAIR_THRESHOLD = 60

function clamp(value: number, max: number) {
  return Math.min(Math.max(value, 0), max)
}

export function toneOf(sentiment: string) {
  if (sentiment === 'positive') {
    return VocSentimentTone.Positive
  }
  if (sentiment === 'negative') {
    return VocSentimentTone.Negative
  }
  return sentiment === 'mixed' ? VocSentimentTone.Mixed : VocSentimentTone.Neutral
}

export function toneColors(tone: VocSentimentTone) {
  return TONE_COLORS[tone]
}

export function themeStatusOf(tone: VocSentimentTone) {
  return THEME_STATUS[tone]
}

interface IGaugePayload {
  scorecard: IVocScorecard | null
  totalSignals: number
}

export function gaugeFrom(payload: IGaugePayload) {
  const positivePct = clamp(Math.round(payload.scorecard?.positivePct ?? 0), FULL_PCT)
  const negativePct = clamp(Math.round(payload.scorecard?.negativePct ?? 0), FULL_PCT - positivePct)
  const positiveCount = Math.round((positivePct * payload.totalSignals) / FULL_PCT)
  const negativeCount = Math.round((negativePct * payload.totalSignals) / FULL_PCT)

  return {
    positivePct,
    negativePct,
    neutralPct: FULL_PCT - positivePct - negativePct,
    positiveCount,
    negativeCount,
    neutralCount: Math.max(payload.totalSignals - positiveCount - negativeCount, 0),
  }
}

export function healthScoreFrom(gauge: ReturnType<typeof gaugeFrom>) {
  const weighted =
    gauge.positivePct * HEALTH_POSITIVE_WEIGHT + gauge.neutralPct * HEALTH_NEUTRAL_WEIGHT
  const score = Math.round(weighted / FULL_PCT)

  if (score >= GRADE_GOOD_THRESHOLD) {
    return { score, grade: VocHealthGrade.Good, tone: VocSentimentTone.Positive }
  }
  if (score >= GRADE_FAIR_THRESHOLD) {
    return { score, grade: VocHealthGrade.Fair, tone: VocSentimentTone.Mixed }
  }
  return { score, grade: VocHealthGrade.Poor, tone: VocSentimentTone.Negative }
}

export function sourceSharesFrom(sourceMix: Record<string, number>) {
  const entries = Object.entries(sourceMix)
  const total = entries.reduce((sum, [, count]) => sum + count, 0)

  return entries
    .map(([key, count]) => ({
      key,
      label: SOURCE_LABELS[key] ?? key,
      count,
      share: total === 0 ? 0 : Math.round((count / total) * FULL_PCT),
      color: SOURCE_COLORS[key] ?? '#6A458C',
    }))
    .sort((a, b) => b.count - a.count) satisfies (IVocSourceShare & { color: string })[]
}
