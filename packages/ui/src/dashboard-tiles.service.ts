import type { ITicketsReport, ITrafficReport } from '@plugins/types/reports'
import { ReportDataState } from '@plugins/types/reports.enums'

import type { IStatTile } from './screen.interfaces'
import { Tone } from './ui.interfaces'

const NO_VALUE = '—'
const NOTHING = 0
const NOT_TRACKED_HINT = 'not tracked yet'
const LAST_30_DAYS_HINT = 'last 30 days'
const NO_TICKETS_HINT = 'no tickets yet'

const VISITORS_KEY = 'visitors'
const PAGE_VIEWS_KEY = 'views'
const OPEN_TICKETS_KEY = 'open'
const RESOLVED_TICKETS_KEY = 'resolved'

const VISITORS_LABEL = 'Visitors'
const PAGE_VIEWS_LABEL = 'Page views'
const OPEN_TICKETS_LABEL = 'Open tickets'
const RESOLVED_TICKETS_LABEL = 'Resolved 30d'

export const DASHBOARD_TILE_KEYS = [
  VISITORS_KEY,
  PAGE_VIEWS_KEY,
  OPEN_TICKETS_KEY,
  RESOLVED_TICKETS_KEY,
]

interface IDashboardTilesPayload {
  tickets: ITicketsReport | null
  traffic: ITrafficReport | null
}

function isCollecting(traffic: ITrafficReport | null): traffic is ITrafficReport {
  return traffic !== null && traffic.state === ReportDataState.HasData
}

function visitorsTile(traffic: ITrafficReport | null) {
  if (!isCollecting(traffic)) {
    return {
      key: VISITORS_KEY,
      label: VISITORS_LABEL,
      value: NO_VALUE,
      hint: NOT_TRACKED_HINT,
      isEmpty: true,
    } satisfies IStatTile
  }

  return {
    key: VISITORS_KEY,
    label: VISITORS_LABEL,
    value: String(traffic.metrics.uniqueVisitors),
    hint: `${traffic.metrics.totalSessions} sessions`,
    isEmpty: false,
  } satisfies IStatTile
}

function pageViewsTile(traffic: ITrafficReport | null) {
  if (!isCollecting(traffic)) {
    return {
      key: PAGE_VIEWS_KEY,
      label: PAGE_VIEWS_LABEL,
      value: NO_VALUE,
      hint: NOT_TRACKED_HINT,
      isEmpty: true,
    } satisfies IStatTile
  }

  return {
    key: PAGE_VIEWS_KEY,
    label: PAGE_VIEWS_LABEL,
    value: String(traffic.metrics.pageViews),
    hint: LAST_30_DAYS_HINT,
    isEmpty: false,
  } satisfies IStatTile
}

function openTicketsHint(tickets: ITicketsReport) {
  if (tickets.state === ReportDataState.HasData) {
    return `${tickets.metrics.totalTickets} total`
  }
  return NO_TICKETS_HINT
}

function replyTimeHint(tickets: ITicketsReport) {
  if (tickets.metrics.avgResponseTimeMinutes === NOTHING) {
    return LAST_30_DAYS_HINT
  }
  return `avg reply ${tickets.metrics.avgResponseTimeMinutes}m`
}

function openTicketsTile(tickets: ITicketsReport | null) {
  if (tickets === null) {
    return {
      key: OPEN_TICKETS_KEY,
      label: OPEN_TICKETS_LABEL,
      value: String(NOTHING),
      hint: NO_TICKETS_HINT,
      isEmpty: true,
    } satisfies IStatTile
  }

  return {
    key: OPEN_TICKETS_KEY,
    label: OPEN_TICKETS_LABEL,
    value: String(tickets.metrics.openTickets),
    hint: openTicketsHint(tickets),
    tone: tickets.metrics.openTickets > NOTHING ? Tone.Warn : Tone.Neutral,
    isEmpty: tickets.state !== ReportDataState.HasData,
  } satisfies IStatTile
}

function resolvedTicketsTile(tickets: ITicketsReport | null) {
  if (tickets === null) {
    return {
      key: RESOLVED_TICKETS_KEY,
      label: RESOLVED_TICKETS_LABEL,
      value: String(NOTHING),
      hint: NO_TICKETS_HINT,
      isEmpty: true,
    } satisfies IStatTile
  }

  return {
    key: RESOLVED_TICKETS_KEY,
    label: RESOLVED_TICKETS_LABEL,
    value: String(tickets.metrics.resolvedTickets),
    hint: replyTimeHint(tickets),
    tone: Tone.Ok,
    isEmpty: tickets.state !== ReportDataState.HasData,
  } satisfies IStatTile
}

export function toDashboardTiles(payload: IDashboardTilesPayload) {
  return [
    visitorsTile(payload.traffic),
    pageViewsTile(payload.traffic),
    openTicketsTile(payload.tickets),
    resolvedTicketsTile(payload.tickets),
  ]
}
