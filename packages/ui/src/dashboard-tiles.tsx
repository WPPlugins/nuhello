import type { ITicketsReport, ITrafficReport } from '@plugins/types/reports'

import { DASHBOARD_TILE_KEYS, toDashboardTiles } from './dashboard-tiles.service'
import { KpiTile } from './kpi-tile'
import { KpiTileSkeleton } from './kpi-tile-skeleton'

interface IDashboardTilesProps {
  tickets: ITicketsReport | null
  traffic: ITrafficReport | null
  isLoading: boolean
}

const GRID_CLASSES = 'mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4'

export function DashboardTiles({ tickets, traffic, isLoading }: IDashboardTilesProps) {
  if (isLoading) {
    return (
      <div className={GRID_CLASSES}>
        {DASHBOARD_TILE_KEYS.map((key) => (
          <KpiTileSkeleton key={key} />
        ))}
      </div>
    )
  }

  return (
    <div className={GRID_CLASSES}>
      {toDashboardTiles({ tickets, traffic }).map((tile) => (
        <KpiTile key={tile.key} tile={tile} />
      ))}
    </div>
  )
}
