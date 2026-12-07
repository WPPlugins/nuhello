import type { IUsageMeter } from '@plugins/types/monetization'

import { Meter } from './meter'
import { Tag } from './tag'
import { cn } from './cn'
import { formatMeterLimit } from './plan-format.service'
import { isUnlimited, meterPercent, meterTone } from './plan-usage.service'
import { Tone } from './ui.interfaces'

interface IPlanMeterCardProps {
  meter: IUsageMeter
}

export function PlanMeterCard({ meter }: IPlanMeterCardProps) {
  const tone = meterTone(meter)
  const percent = meterPercent(meter)
  const isAtRisk = tone !== Tone.Neutral
  const isCapped = !isUnlimited(meter)

  return (
    <div className="rounded-box bg-white p-4">
      <div className="flex items-center gap-2">
        <span className="min-w-0 flex-1 truncate text-[11px] font-semibold uppercase tracking-[0.4px] text-faint">
          {meter.name}
        </span>
        {isAtRisk ? (
          <Tag label={`${percent}%`} tone={tone} />
        ) : (
          isCapped && (
            <span className="flex-none text-[11.5px] tabular-nums text-faint">{percent}%</span>
          )
        )}
      </div>

      <p className="mt-2 text-[20px] font-bold leading-none tracking-[-0.6px] tabular-nums">
        {meter.used.toLocaleString()}
        <span className="text-[13px] font-medium tracking-normal text-muted">
          {' / '}
          {formatMeterLimit(meter)}
        </span>
      </p>

      <Meter
        value={percent}
        label={`${meter.name} usage`}
        isWarning={isAtRisk}
        className={cn('mt-3 h-1', !isCapped && 'opacity-40')}
      />
    </div>
  )
}
