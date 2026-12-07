import type {
  IHomeBrandHealth,
  IHomeConversations,
  IHomeCustomers,
  IHomeInbox,
  IHomeSentiment,
  IHomeUptime,
} from '@plugins/types/home-analytics'

import type { IStatTile } from './screen.interfaces'
import { Tone } from './ui.interfaces'

const NO_VALUE = '—'
const NOTHING = 0
const FULL_UPTIME = 100
const STRONG_BRAND_SCORE = 80
const NO_DATA_HINT = 'no data yet'

const MESSAGES_KEY = 'messages'
const VISITORS_KEY = 'visitors'
const SENTIMENT_KEY = 'sentiment'
const HANDOFF_KEY = 'handoff'
const UPTIME_KEY = 'uptime'
const BRAND_KEY = 'brand'

const MESSAGES_LABEL = 'Messages'
const VISITORS_LABEL = 'Visitors'
const SENTIMENT_LABEL = 'Sentiment'
const HANDOFF_LABEL = 'Handoff requested'
const UPTIME_LABEL = 'Uptime'
const BRAND_LABEL = 'Brand score'

export interface IHomeAnalyticsCardsPayload {
  conversations: IHomeConversations | null
  customers: IHomeCustomers | null
  sentiment: IHomeSentiment | null
  inbox: IHomeInbox | null
  uptime: IHomeUptime | null
  brandHealth: IHomeBrandHealth | null
}

export const HOME_ANALYTICS_CARD_KEYS = [
  MESSAGES_KEY,
  VISITORS_KEY,
  SENTIMENT_KEY,
  HANDOFF_KEY,
  UPTIME_KEY,
  BRAND_KEY,
]

function messagesTile(conversations: IHomeConversations | null) {
  if (conversations === null) {
    return {
      key: MESSAGES_KEY,
      label: MESSAGES_LABEL,
      value: NO_VALUE,
      hint: NO_DATA_HINT,
      isEmpty: true,
    } satisfies IStatTile
  }
  return {
    key: MESSAGES_KEY,
    label: MESSAGES_LABEL,
    value: String(conversations.totalMessages.value),
    hint: `${conversations.messagesPerConversation.value} per conversation`,
    isEmpty: false,
  } satisfies IStatTile
}

function visitorsTile(customers: IHomeCustomers | null) {
  if (customers === null) {
    return {
      key: VISITORS_KEY,
      label: VISITORS_LABEL,
      value: NO_VALUE,
      hint: NO_DATA_HINT,
      isEmpty: true,
    } satisfies IStatTile
  }
  return {
    key: VISITORS_KEY,
    label: VISITORS_LABEL,
    value: String(customers.visitors.value),
    hint: `${customers.sessions.value} sessions`,
    isEmpty: false,
  } satisfies IStatTile
}

function sentimentTile(sentiment: IHomeSentiment | null) {
  if (sentiment === null || sentiment.messagesScored === NOTHING) {
    return {
      key: SENTIMENT_KEY,
      label: SENTIMENT_LABEL,
      value: NO_VALUE,
      hint: NO_DATA_HINT,
      isEmpty: true,
    } satisfies IStatTile
  }
  return {
    key: SENTIMENT_KEY,
    label: SENTIMENT_LABEL,
    value: String(sentiment.sentimentScore.value),
    hint: `${sentiment.messagesScored} scored`,
    tone: sentiment.sentimentScore.value >= NOTHING ? Tone.Ok : Tone.Warn,
    isEmpty: false,
  } satisfies IStatTile
}

function handoffTile(inbox: IHomeInbox | null) {
  if (inbox === null) {
    return {
      key: HANDOFF_KEY,
      label: HANDOFF_LABEL,
      value: NO_VALUE,
      hint: NO_DATA_HINT,
      isEmpty: true,
    } satisfies IStatTile
  }
  return {
    key: HANDOFF_KEY,
    label: HANDOFF_LABEL,
    value: String(inbox.handoffRequested.value),
    hint: `${inbox.needsAttention.value} need attention`,
    tone: inbox.handoffRequested.value > NOTHING ? Tone.Warn : Tone.Neutral,
    isEmpty: false,
  } satisfies IStatTile
}

function uptimeTile(uptime: IHomeUptime | null) {
  if (uptime === null) {
    return {
      key: UPTIME_KEY,
      label: UPTIME_LABEL,
      value: NO_VALUE,
      hint: NO_DATA_HINT,
      isEmpty: true,
    } satisfies IStatTile
  }
  return {
    key: UPTIME_KEY,
    label: UPTIME_LABEL,
    value: `${uptime.uptime.value}%`,
    hint: `${uptime.incidents.value} incidents`,
    tone: uptime.uptime.value >= FULL_UPTIME ? Tone.Ok : Tone.Warn,
    isEmpty: false,
  } satisfies IStatTile
}

function brandTile(brandHealth: IHomeBrandHealth | null) {
  if (brandHealth === null) {
    return {
      key: BRAND_KEY,
      label: BRAND_LABEL,
      value: NO_VALUE,
      hint: NO_DATA_HINT,
      isEmpty: true,
    } satisfies IStatTile
  }
  return {
    key: BRAND_KEY,
    label: BRAND_LABEL,
    value: String(brandHealth.brandScore.value),
    hint: `performance ${brandHealth.brandPerformance.value}`,
    tone: brandHealth.brandScore.value >= STRONG_BRAND_SCORE ? Tone.Ok : Tone.Info,
    isEmpty: false,
  } satisfies IStatTile
}

export function toHomeAnalyticsCards(payload: IHomeAnalyticsCardsPayload) {
  return [
    messagesTile(payload.conversations),
    visitorsTile(payload.customers),
    sentimentTile(payload.sentiment),
    handoffTile(payload.inbox),
    uptimeTile(payload.uptime),
    brandTile(payload.brandHealth),
  ]
}
