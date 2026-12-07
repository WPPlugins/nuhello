import { Frown, Meh, MessageSquare, Smile } from 'lucide-react'
import type { IVocOverview } from '@plugins/types/voc'

import { gaugeFrom } from './voc.service'

interface IVocScorecardTilesProps {
  overview: IVocOverview
}

const AMBER_CLASSES = 'bg-[#fbf0dd] text-[#e08a1e]'
const BLUE_CLASSES = 'bg-[#e9effd] text-[#4f7cf0]'
const GREEN_CLASSES = 'bg-[#e9f7e4] text-[#2f8f1f]'
const NEGATIVE_WATCH_PCT = 25

function toTiles(overview: IVocOverview) {
  const gauge = gaugeFrom({ scorecard: overview.scorecard, totalSignals: overview.totalPosts })
  const totalSignals = gauge.positiveCount + gauge.neutralCount + gauge.negativeCount
  const sourceCount = Object.keys(overview.sourceMix).length

  return [
    {
      key: 'total',
      label: 'Total signals',
      value: totalSignals,
      context: `Across ${sourceCount} sources`,
      icon: MessageSquare,
      toneClasses: BLUE_CLASSES,
    },
    {
      key: 'negative',
      label: 'Negative sentiment',
      value: gauge.negativeCount,
      context: `${gauge.negativePct}% of ${totalSignals} signals`,
      icon: Frown,
      toneClasses: gauge.negativePct >= NEGATIVE_WATCH_PCT ? AMBER_CLASSES : GREEN_CLASSES,
    },
    {
      key: 'neutral',
      label: 'Neutral sentiment',
      value: gauge.neutralCount,
      context: `${gauge.neutralPct}% of ${totalSignals} signals`,
      icon: Meh,
      toneClasses: BLUE_CLASSES,
    },
    {
      key: 'positive',
      label: 'Positive sentiment',
      value: gauge.positiveCount,
      context: `${gauge.positivePct}% of ${totalSignals} signals`,
      icon: Smile,
      toneClasses: GREEN_CLASSES,
    },
  ]
}

export function VocScorecardTiles({ overview }: IVocScorecardTilesProps) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {toTiles(overview).map((tile) => {
        const TileIcon = tile.icon
        return (
          <div
            key={tile.key}
            className="relative min-h-[110px] rounded-[14px] border border-hair bg-white p-4"
          >
            <p className="pr-9 text-sm font-medium leading-[1.3] text-muted">{tile.label}</p>
            <span
              className={`absolute right-[14px] top-[14px] grid size-7 place-items-center rounded-full ${tile.toneClasses}`}
            >
              <TileIcon className="h-4 w-4" />
            </span>
            <p className="mt-[14px] text-2xl font-bold tracking-[-0.01em] tabular-nums">
              {tile.value}
            </p>
            <p className="mt-1.5 text-[11.5px] leading-[1.45] text-muted">{tile.context}</p>
          </div>
        )
      })}
    </div>
  )
}
