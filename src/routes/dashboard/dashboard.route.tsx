import { BrandHealthSummaryStrip } from '@plugins/ui/brand-health-summary-strip'
import { DashboardTiles } from '@plugins/ui/dashboard-tiles'
import { HomeAnalyticsCards } from '@plugins/ui/home-analytics-cards'
import { TrafficSourcesPanel } from '@plugins/ui/traffic-sources-panel'
import { VisitorsTrendPanel } from '@plugins/ui/visitors-trend-panel'

import { useBrandHealthSummaryQuery } from '@/hooks/use-brand-health.query'
import {
  useHomeBrandHealthQuery,
  useHomeConversationsQuery,
  useHomeCustomersQuery,
  useHomeInboxQuery,
  useHomeSentimentQuery,
  useHomeUptimeQuery,
} from '@/hooks/use-home-analytics.query'
import { useTicketsReportQuery, useTrafficReportQuery } from '@/hooks/use-reports.query'

export function DashboardRoute() {
  const ticketsQuery = useTicketsReportQuery()
  const trafficQuery = useTrafficReportQuery()
  const brandHealthQuery = useBrandHealthSummaryQuery()

  const conversationsQuery = useHomeConversationsQuery()
  const customersQuery = useHomeCustomersQuery()
  const sentimentQuery = useHomeSentimentQuery()
  const inboxQuery = useHomeInboxQuery()
  const uptimeQuery = useHomeUptimeQuery()
  const homeBrandHealthQuery = useHomeBrandHealthQuery()

  const isHomeAnalyticsLoading =
    conversationsQuery.isLoading ||
    customersQuery.isLoading ||
    sentimentQuery.isLoading ||
    inboxQuery.isLoading ||
    uptimeQuery.isLoading ||
    homeBrandHealthQuery.isLoading

  return (
    <div>
      <h2 className="sr-only">Dashboard</h2>

      <HomeAnalyticsCards
        cards={{
          conversations: conversationsQuery.data ?? null,
          customers: customersQuery.data ?? null,
          sentiment: sentimentQuery.data ?? null,
          inbox: inboxQuery.data ?? null,
          uptime: uptimeQuery.data ?? null,
          brandHealth: homeBrandHealthQuery.data ?? null,
        }}
        isLoading={isHomeAnalyticsLoading}
      />

      <DashboardTiles
        tickets={ticketsQuery.data ?? null}
        traffic={trafficQuery.data ?? null}
        isLoading={ticketsQuery.isLoading || trafficQuery.isLoading}
      />

      <div className="mb-4 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <VisitorsTrendPanel
          chart={trafficQuery.data?.chart ?? null}
          isLoading={trafficQuery.isLoading}
          isError={trafficQuery.isError}
          onRetry={() => void trafficQuery.refetch()}
        />

        <TrafficSourcesPanel
          sources={trafficQuery.data?.trafficSources ?? null}
          isLoading={trafficQuery.isLoading}
          isError={trafficQuery.isError}
          onRetry={() => void trafficQuery.refetch()}
        />
      </div>

      <BrandHealthSummaryStrip
        summary={brandHealthQuery.data ?? null}
        isLoading={brandHealthQuery.isLoading}
        isError={brandHealthQuery.isError}
        onRetry={() => void brandHealthQuery.refetch()}
      />
    </div>
  )
}
