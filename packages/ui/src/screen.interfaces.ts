import type { Tone } from './ui.interfaces'
import type { ChatbotAvailability, TicketState } from './screen.enums'

export interface IStoreAccessScope {
  title: string
  detail: string
}

export interface IStatTile {
  key: string
  label: string
  value: string
  hint: string
  isEmpty: boolean
  tone?: Tone
}

export interface IChartBar {
  key: string
  label: string
  value: number
  heightPercent: number
}

export interface ITrafficSourceRow {
  key: string
  label: string
  value: number
  percentage: number
}

export interface IScoreCategory {
  key: string
  label: string
  score: number
  checks?: number
  issues?: number
}

export interface ITicketMessage {
  id: string
  author: string
  initials: string
  sentAt: string
  body: string
  isOutbound: boolean
}

export interface ITicket {
  id: string
  person: string
  initials: string
  email: string
  subject: string
  preview: string
  receivedAt: string
  state: TicketState
  isStarred: boolean
  isUnread: boolean
  messages: ITicketMessage[]
}

export interface IChatbotOption {
  id: string
  name: string
  initials: string
  detail: string
  availability: ChatbotAvailability
  logoUrl: string | null
}
