import { VocEmptyState } from '@plugins/ui/voc-empty-state'
import { VocOverviewSkeleton } from '@plugins/ui/voc-overview-skeleton'
import { VocOverviewView } from '@plugins/ui/voc-overview-view'

import { InlineRetryNote } from '@/components/inline-retry-note'
import { useVocOverviewQuery } from '@/hooks/use-voc.query'

export function VoiceOfCustomerRoute() {
  const { data, isLoading, isError, refetch } = useVocOverviewQuery()

  if (isLoading) {
    return <VocOverviewSkeleton />
  }

  if (isError || data === undefined) {
    return (
      <InlineRetryNote message="Could not load Voice of Customer." onRetry={() => void refetch()} />
    )
  }

  if (data.themes.length === 0 && data.themeSplit === null) {
    return <VocEmptyState label="No customer feedback has been analysed yet." />
  }

  return <VocOverviewView overview={data} />
}
