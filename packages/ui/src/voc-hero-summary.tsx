import type { IVocOverview } from '@plugins/types/voc'

import { VocSentimentTone, gaugeFrom, healthScoreFrom, toneColors } from './voc.service'

interface IVocHeroSummaryProps {
  overview: IVocOverview
}

export function VocHeroSummary({ overview }: IVocHeroSummaryProps) {
  const gauge = gaugeFrom({ scorecard: overview.scorecard, totalSignals: overview.totalPosts })
  const health = healthScoreFrom(gauge)
  const tone = toneColors(health.tone)

  const slices = overview.themeSplit
    ? [
        {
          label: 'Negative',
          pct: overview.themeSplit.negativePct,
          tone: VocSentimentTone.Negative,
        },
        { label: 'Mixed', pct: overview.themeSplit.mixedPct, tone: VocSentimentTone.Mixed },
        {
          label: 'Positive',
          pct: overview.themeSplit.positivePct,
          tone: VocSentimentTone.Positive,
        },
      ]
    : []

  return (
    <div className="flex flex-col gap-3 rounded-[14px] border border-hair bg-gradient-to-b from-brand-100 to-transparent to-90% px-[18px] py-4 sm:flex-row sm:items-center sm:gap-[18px]">
      <div className="flex-1">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-brand">
          {`What customers are saying · ${overview.totalPosts} signals`}
        </p>
        <p className="mt-[7px] max-w-[58ch] text-[15px] font-normal leading-[1.45] tracking-[-0.005em] text-ink-2">
          {overview.summaryText}
        </p>
      </div>

      <div className="w-full shrink-0 sm:w-[262px]">
        <div className="flex items-baseline gap-1">
          <span
            className="text-[22px] font-bold leading-none tracking-[-0.01em] tabular-nums"
            style={{ color: tone.badgeText }}
          >
            {health.score}
          </span>
          <span className="text-[12px] font-semibold text-faint">/100</span>
          <span className="ml-1 text-[10.5px] font-medium text-muted">customer health score</span>
          <span
            className="ml-auto rounded-full px-1.5 py-[2px] text-[9.5px] font-bold uppercase tracking-[0.06em]"
            style={{ backgroundColor: tone.badgeBg, color: tone.badgeText }}
          >
            {health.grade}
          </span>
        </div>

        <div className="mt-[7px] flex flex-nowrap items-center gap-x-[9px]">
          {slices.map((slice) => (
            <span key={slice.label} className="flex items-center gap-1 text-[10.5px] text-muted">
              <span
                aria-hidden="true"
                className="size-[6px] rounded-full"
                style={{ backgroundColor: toneColors(slice.tone).badgeText }}
              />
              <b className="font-bold text-ink-2">{`${slice.pct}%`}</b>
              {slice.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
