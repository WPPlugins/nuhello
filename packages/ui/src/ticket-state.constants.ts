import { TicketState } from '@plugins/types/ticket.enums'

import { Tone } from './ui.interfaces'

export const TICKET_STATE_TONES: Record<TicketState, Tone> = {
  [TicketState.Open]: Tone.Info,
  [TicketState.Active]: Tone.Warn,
  [TicketState.Done]: Tone.Ok,
}

export const TICKET_STATE_LABELS: Record<TicketState, string> = {
  [TicketState.Open]: 'Open',
  [TicketState.Active]: 'Active',
  [TicketState.Done]: 'Done',
}
