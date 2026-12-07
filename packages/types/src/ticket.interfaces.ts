import type { TicketLabel, TicketState } from './ticket.enums'

export interface IOldestWaitingTicket {
  ticketId: string
  person: string
  subject: string
  waitingSince: string | null
}

export interface ITicketPressure {
  overdueCount: number
  openCount: number
  olderThanHours: number
  oldest: IOldestWaitingTicket | null
}

export interface ITicketListItem {
  id: string
  person: string
  initials: string
  email: string
  subject: string
  preview: string
  receivedAt: string | null
  state: TicketState
  isStarred: boolean
  isUnread: boolean
}

export interface ITicketList {
  items: ITicketListItem[]
  page: number
  take: number
}

export interface ITicketCounts {
  open: number
  active: number
  done: number
  starred: number
  unread: number
}

export interface ITicketMessage {
  id: string
  author: string
  initials: string
  sentAt: string | null
  isOutbound: boolean
  body: string
}

export interface ITicketThread extends ITicketListItem {
  messages: ITicketMessage[]
}

export interface IListTicketsPayload {
  botId: string
  state?: TicketState
  isStarredOnly?: boolean
  searchTerm?: string
  page?: number
  take?: number
}

export interface IUpdateTicketLabelPayload {
  ticketId: string
  label: TicketLabel
  value: boolean
}

export interface IToggleTicketLabelPayload {
  label: TicketLabel
  value: boolean
}

export interface IReplyToTicketPayload {
  ticketId: string
  botId: string
  email: string
  subject: string
  body: string
}
