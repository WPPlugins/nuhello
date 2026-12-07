export enum InboxQueue {
  Attention = 'attention',
  InProgress = 'in_progress',
  Open = 'open',
  Resolved = 'resolved',
  Closed = 'closed',
}

export enum InboxItemKind {
  Conversation = 'conversation',
  Ticket = 'ticket',
}

export enum InboxMessageOrigin {
  Visitor = 'visitor',
  Agent = 'agent',
}

export enum InboxFilterKey {
  All = 'all',
  Attention = 'attention',
  InProgress = 'in_progress',
  Resolved = 'resolved',
  Closed = 'closed',
}
