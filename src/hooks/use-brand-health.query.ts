import { useQuery } from '@tanstack/react-query'
import { ApiServices } from '@plugins/api-client/apis'
import type { IBrandHealthFixPayload } from '@plugins/types/brand-health'
import { AUDIT_POLL_INTERVAL_MS, isAuditRunning } from '@plugins/ui/brand-health-audit.service'

import { useSessionStore } from '@/stores/session.store'

export const BRAND_HEALTH_OVERVIEW_KEY = 'brand-health-overview'
const BRAND_HEALTH_ISSUES_KEY = 'brand-health-issues'
const BRAND_HEALTH_SUMMARY_KEY = 'brand-health-summary'
const BRAND_HEALTH_FIX_KEY = 'brand-health-fix'

export function useBrandHealthOverviewQuery() {
  const botId = useSessionStore((state) => state.botId)

  return useQuery({
    queryKey: [BRAND_HEALTH_OVERVIEW_KEY, botId],
    queryFn: () => ApiServices.getBrandHealthOverview(botId),
    enabled: botId !== '',
    retry: false,
    refetchInterval: (query) =>
      isAuditRunning(query.state.data?.auditStatus) ? AUDIT_POLL_INTERVAL_MS : false,
    refetchIntervalInBackground: true,
  })
}

export function useBrandHealthIssuesQuery() {
  const botId = useSessionStore((state) => state.botId)

  return useQuery({
    queryKey: [BRAND_HEALTH_ISSUES_KEY, botId],
    queryFn: () => ApiServices.getBrandHealthIssues(botId),
    enabled: botId !== '',
    retry: false,
  })
}

export function useBrandHealthSummaryQuery() {
  const botId = useSessionStore((state) => state.botId)

  return useQuery({
    queryKey: [BRAND_HEALTH_SUMMARY_KEY, botId],
    queryFn: () => ApiServices.getWordpressBrandHealth(botId),
    enabled: botId !== '',
    retry: false,
  })
}

export function useBrandHealthFixQuery(payload: IBrandHealthFixPayload) {
  return useQuery({
    queryKey: [BRAND_HEALTH_FIX_KEY, payload.botId, payload.issueId],
    queryFn: () => ApiServices.getBrandHealthFix(payload),
    retry: false,
  })
}
