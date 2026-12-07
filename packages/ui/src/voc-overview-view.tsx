import type { IVocOverview } from '@plugins/types/voc'

import { VocHeroSummary } from './voc-hero-summary'
import { VocScorecardTiles } from './voc-scorecard-tiles'
import { VocSourceMix } from './voc-source-mix'
import { VocWeightedThemes } from './voc-weighted-themes'
import { VocWordCloud } from './voc-word-cloud'

interface IVocOverviewViewProps {
  overview: IVocOverview
}

const THEME_PREVIEW_LIMIT = 10

export function VocOverviewView({ overview }: IVocOverviewViewProps) {
  return (
    <div className="flex flex-col gap-4">
      <VocHeroSummary overview={overview} />
      <VocScorecardTiles overview={overview} />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <VocWeightedThemes themes={overview.themes} previewLimit={THEME_PREVIEW_LIMIT} />

        <div className="flex flex-col gap-4">
          <VocWordCloud keywords={overview.topKeywords} />
          <VocSourceMix sourceMix={overview.sourceMix} />
        </div>
      </div>
    </div>
  )
}
