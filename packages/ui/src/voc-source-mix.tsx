import { sourceSharesFrom } from './voc.service'

interface IVocSourceMixProps {
  sourceMix: Record<string, number>
}

export function VocSourceMix({ sourceMix }: IVocSourceMixProps) {
  const sources = sourceSharesFrom(sourceMix)

  return (
    <div className="rounded-[14px] border border-hair p-4">
      <h2 className="text-sm font-semibold">Where it&apos;s coming from</h2>
      <p className="mt-[3px] text-[11.5px] leading-[1.4] text-muted">
        Reviews and mentions across your connected channels.
      </p>

      {sources.length === 0 ? (
        <p className="mt-3 py-2 text-xs text-faint">No sources connected yet.</p>
      ) : (
        <ul className="mt-3 flex flex-col gap-2.5">
          {sources.map((source) => (
            <li key={source.key} className="flex items-center gap-2.5 text-[12px]">
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full"
                style={{ backgroundColor: source.color }}
              />
              <span className="min-w-0 flex-1 truncate text-ink-2">{source.label}</span>
              <span className="h-1.5 w-[110px] shrink-0 overflow-hidden rounded-full bg-track-2">
                <span
                  className="block h-full rounded-full"
                  style={{ width: `${source.share}%`, backgroundColor: source.color }}
                />
              </span>
              <span className="w-8 shrink-0 text-right font-semibold tabular-nums">
                {`${source.share}%`}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
