import type { IUsageMeter } from '@plugins/types/monetization'

import { Button } from './button'
import { PlanMeterCard } from './plan-meter-card'
import { SectionLabel } from './section-label'
import { Surface } from './surface'
import { formatPlanDate } from './plan-format.service'
import { hiddenMeterCount, topMeters } from './plan-usage.service'
import { ButtonSize, ButtonVariant, SurfaceTone } from './ui.interfaces'

interface IPlanUsagePanelProps {
  meters: readonly IUsageMeter[]
  periodEndsAt: string | null
  onSeeAllUsage: () => void
}

export function PlanUsagePanel({ meters, periodEndsAt, onSeeAllUsage }: IPlanUsagePanelProps) {
  const cards = topMeters(meters)
  const hidden = hiddenMeterCount(meters)
  const resetLabel = formatPlanDate(periodEndsAt)

  return (
    <Surface tone={SurfaceTone.Sunk} className="mb-5 p-5">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <SectionLabel>Usage</SectionLabel>
          {resetLabel !== null && (
            <p className="mt-[3px] text-[11.5px] text-muted">Resets on {resetLabel}</p>
          )}
        </div>
        <Button variant={ButtonVariant.Ghost} size={ButtonSize.Small} onClick={onSeeAllUsage}>
          {hidden > 0 ? `See all ${hidden + cards.length}` : 'See all usage'}
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((meter) => (
          <PlanMeterCard key={meter.featureKey} meter={meter} />
        ))}
      </div>
    </Surface>
  )
}
