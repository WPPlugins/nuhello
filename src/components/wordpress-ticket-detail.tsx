import { TicketDetail } from '@plugins/ui/ticket-detail'

import { InlineRetryNote } from '@/components/inline-retry-note'
import { WordpressTicketDetailSkeleton } from '@/components/wordpress-ticket-detail-skeleton'
import { useTicketActions } from '@/hooks/use-ticket-actions.mutation'
import { useTicketThreadQuery } from '@/hooks/use-ticket-thread.query'

interface IWordpressTicketDetailProps {
  ticketId: string
}

export function WordpressTicketDetail({ ticketId }: IWordpressTicketDetailProps) {
  const { data, isPending, isError, refetch } = useTicketThreadQuery(ticketId)
  const { toggleLabel, sendReply } = useTicketActions({
    ticketId,
    email: data?.email ?? '',
    subject: data?.subject ?? '',
  })

  if (isPending) {
    return <WordpressTicketDetailSkeleton />
  }

  if (isError || data === undefined) {
    return <InlineRetryNote message="Could not load this ticket." onRetry={() => void refetch()} />
  }

  return (
    <TicketDetail
      ticket={data}
      onReply={(body) => sendReply.mutate(body)}
      onToggleLabel={(payload) => toggleLabel.mutate(payload)}
    />
  )
}
