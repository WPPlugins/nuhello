import type { IInboxFilter, IInboxQueueCounts } from '@plugins/types/inbox'
import { InboxFilterKey, InboxQueue } from '@plugins/types/inbox.enums'

import { Tone } from './ui.interfaces'

const ALL_INBOX_FILTER: IInboxFilter = { key: InboxFilterKey.All, label: 'All', queue: null }

export const DEFAULT_INBOX_FILTER = ALL_INBOX_FILTER

export const INBOX_FILTERS: readonly IInboxFilter[] = [
  ALL_INBOX_FILTER,
  { key: InboxFilterKey.Attention, label: 'Needs attention', queue: InboxQueue.Attention },
  { key: InboxFilterKey.InProgress, label: 'In progress', queue: InboxQueue.InProgress },
  { key: InboxFilterKey.Resolved, label: 'Resolved', queue: InboxQueue.Resolved },
  { key: InboxFilterKey.Closed, label: 'Closed', queue: InboxQueue.Closed },
]

export const INBOX_QUEUE_LABELS: Record<InboxQueue, string> = {
  [InboxQueue.Attention]: 'Needs attention',
  [InboxQueue.InProgress]: 'In progress',
  [InboxQueue.Open]: 'Open',
  [InboxQueue.Resolved]: 'Resolved',
  [InboxQueue.Closed]: 'Closed',
}

export const INBOX_QUEUE_TONES: Record<InboxQueue, Tone> = {
  [InboxQueue.Attention]: Tone.Critical,
  [InboxQueue.InProgress]: Tone.Warn,
  [InboxQueue.Open]: Tone.Info,
  [InboxQueue.Resolved]: Tone.Ok,
  [InboxQueue.Closed]: Tone.Neutral,
}

export function inboxFilterOf(key: InboxFilterKey) {
  return INBOX_FILTERS.find((filter) => filter.key === key) ?? ALL_INBOX_FILTER
}

interface IReadInboxFilterCountPayload {
  counts: IInboxQueueCounts | null
  filter: IInboxFilter
}

export function readInboxFilterCount(payload: IReadInboxFilterCountPayload) {
  if (payload.counts === null) {
    return null
  }
  if (payload.filter.queue !== null) {
    return payload.counts[payload.filter.queue]
  }
  return Object.values(payload.counts).reduce((total, count) => total + count, 0)
}
