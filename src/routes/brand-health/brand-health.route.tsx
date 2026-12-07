import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Note } from '@plugins/ui/note'
import { Tone } from '@plugins/ui/ui.interfaces'

import { BrandHealthCategoryBars } from '@plugins/ui/brand-health-category-bars'
import { BrandHealthCompetitorsCard } from '@plugins/ui/brand-health-competitors-card'
import { BrandHealthFixDrawer } from '@/components/brand-health-fix-drawer'
import { BrandHealthPending } from '@/components/brand-health-pending'
import { BrandHealthRunAuditButton } from '@/components/brand-health-run-audit-button'
import { BrandHealthPriorityIssues } from '@plugins/ui/brand-health-priority-issues'
import { BrandHealthReputationCard } from '@plugins/ui/brand-health-reputation-card'
import { BrandHealthScoreHero } from '@plugins/ui/brand-health-score-hero'
import { InlineRetryNote } from '@/components/inline-retry-note'
import { getNuhelloConfig } from '@/config/client-config'
import { isAuditRunning } from '@plugins/ui/brand-health-audit.service'
import { useBrandHealthOverviewQuery } from '@/hooks/use-brand-health.query'
import { useSessionStore } from '@/stores/session.store'

export function BrandHealthRoute() {
  const navigate = useNavigate()
  const botId = useSessionStore((state) => state.botId)
  const { siteLabel } = getNuhelloConfig()
  const [activeIssueId, setActiveIssueId] = useState('')

  const { data, isLoading, isError, refetch } = useBrandHealthOverviewQuery()

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <div className="nh-skeleton h-[126px] rounded-box" />
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
          <div className="nh-skeleton h-96 rounded-box" />
          <div className="flex flex-col gap-4">
            <div className="nh-skeleton h-44 rounded-box" />
            <div className="nh-skeleton h-40 rounded-box" />
          </div>
        </div>
      </div>
    )
  }

  if (isError || data === undefined) {
    return <InlineRetryNote message="Could not load brand health." onRetry={() => void refetch()} />
  }

  if (data.score === null) {
    return <BrandHealthPending status={data.auditStatus} siteLabel={siteLabel} />
  }

  const isRunning = isAuditRunning(data.auditStatus)

  return (
    <div className="flex flex-col gap-4">
      {isRunning && (
        <Note tone={Tone.Info}>
          <b className="font-semibold">Audit running.</b> We&apos;re crawling your site and running
          35 checks. The scores below are from the last audit and will refresh on their own.
        </Note>
      )}

      <BrandHealthScoreHero
        score={data.score}
        action={<BrandHealthRunAuditButton botId={botId} isRunning={isRunning} />}
      />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <BrandHealthPriorityIssues
          issues={data.priorityIssues}
          totalIssues={data.totalIssues}
          onFix={setActiveIssueId}
          onViewAll={() => void navigate('/brand-health/issues')}
        />

        <div className="flex flex-col gap-4">
          <BrandHealthCategoryBars categories={data.categories} />
          <BrandHealthReputationCard
            rows={data.reputation}
            isConnected={data.reputationConnected}
            onAnalyse={() => void navigate('/voice-of-customer')}
          />
          <BrandHealthCompetitorsCard competitors={data.competitors} />
        </div>
      </div>

      {activeIssueId !== '' && (
        <BrandHealthFixDrawer
          botId={botId}
          issueId={activeIssueId}
          onClose={() => setActiveIssueId('')}
        />
      )}
    </div>
  )
}
