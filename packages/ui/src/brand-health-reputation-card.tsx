import type { IBrandHealthReputationRow } from '@plugins/types/brand-health'
import { Surface } from './surface'

interface IBrandHealthReputationCardProps {
  rows: IBrandHealthReputationRow[]
  isConnected: boolean
  onAnalyse: () => void
}

function emptyMessage(isConnected: boolean) {
  return isConnected ? 'No reviews collected yet.' : 'No review platforms connected yet.'
}

export function BrandHealthReputationCard({
  rows,
  isConnected,
  onAnalyse,
}: IBrandHealthReputationCardProps) {
  return (
    <Surface className="p-5">
      <h2 className="text-sm font-semibold">Reputation</h2>
      <p className="mt-1 text-[11px] text-muted">Connected review platforms.</p>

      {rows.length === 0 ? (
        <p className="mt-4 text-xs text-muted">{emptyMessage(isConnected)}</p>
      ) : (
        <div className="mt-4 flex flex-col gap-2.5">
          {rows.map((row) => (
            <div key={row.platform} className="flex items-center gap-2 text-xs">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: row.dotColor }}
              />
              <span className="min-w-0 flex-1 truncate text-ink-2">{row.platform}</span>
              <span className="shrink-0 font-semibold tabular-nums">
                {`${row.rating} ★ · ${row.reviewCount}`}
              </span>
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={onAnalyse}
        className="mt-4 inline-block text-[11.5px] font-bold text-brand hover:underline"
      >
        Analyse in Voice of Customer →
      </button>
    </Surface>
  )
}
