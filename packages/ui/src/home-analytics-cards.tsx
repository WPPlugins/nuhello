import { HOME_ANALYTICS_CARD_KEYS, toHomeAnalyticsCards } from './home-analytics-cards.service'
import type { IHomeAnalyticsCardsPayload } from './home-analytics-cards.service'
import { KpiTile } from './kpi-tile'
import { KpiTileSkeleton } from './kpi-tile-skeleton'

interface IHomeAnalyticsCardsProps {
  cards: IHomeAnalyticsCardsPayload
  isLoading: boolean
}

const GRID_CLASSES = 'mb-4 grid grid-cols-2 gap-3 lg:grid-cols-3'

export function HomeAnalyticsCards({ cards, isLoading }: IHomeAnalyticsCardsProps) {
  if (isLoading) {
    return (
      <div className={GRID_CLASSES}>
        {HOME_ANALYTICS_CARD_KEYS.map((key) => (
          <KpiTileSkeleton key={key} />
        ))}
      </div>
    )
  }

  return (
    <div className={GRID_CLASSES}>
      {toHomeAnalyticsCards(cards).map((tile) => (
        <KpiTile key={tile.key} tile={tile} />
      ))}
    </div>
  )
}
