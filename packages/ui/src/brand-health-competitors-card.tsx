import type { IBrandHealthCompetitor } from '@plugins/types/brand-health'
import { Surface } from './surface'
import { cn } from './cn'

interface IBrandHealthCompetitorsCardProps {
  competitors: IBrandHealthCompetitor[]
}

const RIVAL_BAR_COLOR = '#d6d3dd'

export function BrandHealthCompetitorsCard({ competitors }: IBrandHealthCompetitorsCardProps) {
  const rivalCount = competitors.filter((entry) => !entry.isYou).length

  return (
    <Surface className="p-5">
      <h2 className="text-sm font-semibold">Competitors</h2>
      <p className="mt-1 text-[11px] text-muted">
        {rivalCount === 0
          ? "Run an audit and we'll find the rivals worth tracking."
          : `Brand score vs ${rivalCount} tracked rivals.`}
      </p>

      <div className="mt-4 flex flex-col gap-2.5">
        {competitors.map((competitor) => (
          <div key={competitor.name} className="flex items-center gap-3 text-xs">
            <span
              className={cn(
                'w-[76px] shrink-0 truncate',
                competitor.isYou ? 'font-semibold text-ink' : 'text-muted',
              )}
            >
              {competitor.name}
            </span>
            <span className="h-2 flex-1 overflow-hidden rounded-full bg-track">
              <span
                className="block h-full rounded-full"
                style={{
                  width: `${competitor.score}%`,
                  backgroundColor: competitor.isYou ? 'var(--color-brand)' : RIVAL_BAR_COLOR,
                }}
              />
            </span>
            <span className="w-7 shrink-0 text-right font-bold tabular-nums">
              {competitor.score}
            </span>
          </div>
        ))}
      </div>
    </Surface>
  )
}
