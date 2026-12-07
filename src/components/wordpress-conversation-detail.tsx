import { ConversationDetail } from '@plugins/ui/conversation-detail'
import { toConversationMessages } from '@plugins/ui/inbox-conversation.service'

import { InlineRetryNote } from '@/components/inline-retry-note'
import { WordpressTicketDetailSkeleton } from '@/components/wordpress-ticket-detail-skeleton'
import { useInboxReply } from '@/hooks/use-inbox-reply.mutation'
import { useInboxConversationQuery } from '@/hooks/use-inbox.query'
import type { IWordpressConversationDetailProps } from '@/models/inbox.interfaces'

export function WordpressConversationDetail({ conversationId }: IWordpressConversationDetailProps) {
  const { data, isPending, isError, refetch } = useInboxConversationQuery(conversationId)
  const reply = useInboxReply(conversationId)

  if (isPending) {
    return <WordpressTicketDetailSkeleton />
  }

  if (isError) {
    return <InlineRetryNote message="Could not load this chat." onRetry={() => void refetch()} />
  }

  return (
    <ConversationDetail
      title={data.title}
      messages={toConversationMessages(data.messages)}
      isReplyFailed={reply.isError}
      onReply={(text) => reply.mutate(text)}
    />
  )
}
