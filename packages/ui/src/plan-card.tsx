import { Button } from './button'
import { Tag } from './tag'
import { cn } from './cn'
import { ButtonSize, ButtonVariant, Tone } from './ui.interfaces'

import type { IPlanCardView } from './plan.interfaces'

interface IPlanCardProps {
  plan: IPlanCardView
  onUpgrade: (planKey: string) => void
}

export function PlanCard({ plan, onUpgrade }: IPlanCardProps) {
  return (
    <div
      className={cn(
        'flex flex-col rounded-box border p-4',
        plan.isCurrent && 'border-transparent bg-sunk',
        plan.isRecommended && 'border-brand ring-1 ring-brand',
        !plan.isCurrent && !plan.isRecommended && 'border-hair',
      )}
    >
      <div className="flex min-h-5 items-center gap-2">
        <h3 className="text-[13px] font-bold">{plan.name}</h3>
        {plan.isCurrent && <Tag label="Current" />}
        {plan.isRecommended && <Tag label="Popular" tone={Tone.Brand} />}
      </div>

      <p className="mt-1.5 text-[20px] font-bold leading-none tracking-[-0.8px] tabular-nums">
        {plan.amountLabel}
        <small className="text-[12px] font-medium tracking-normal text-muted">
          {plan.intervalLabel}
        </small>
      </p>

      <ul className="mb-3.5 mt-3 flex flex-1 flex-col gap-1.5">
        {plan.highlights.map((highlight) => (
          <li
            key={highlight.label}
            className={cn(
              'flex gap-2 text-[12.5px] leading-snug',
              highlight.isIncluded ? 'text-ink-2' : 'text-faint',
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                'mt-[3px] flex-none text-[9px] font-extrabold',
                highlight.isIncluded ? 'text-ok' : 'text-check-off',
              )}
            >
              ✓
            </span>
            {highlight.label}
          </li>
        ))}
      </ul>

      <Button
        variant={plan.isRecommended ? ButtonVariant.Primary : ButtonVariant.Outline}
        size={ButtonSize.Small}
        isFullWidth
        disabled={!plan.isActionable}
        onClick={() => onUpgrade(plan.key)}
      >
        {plan.actionLabel}
      </Button>
    </div>
  )
}
