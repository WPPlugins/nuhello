interface IVocWordCloudProps {
  keywords: string[]
}

const SIZE_STEPS = ['text-[19px]', 'text-[16px]', 'text-[14px]', 'text-[12.5px]']

function stepFor(index: number, total: number) {
  const bucket = Math.floor((index / Math.max(total, 1)) * SIZE_STEPS.length)
  return Math.min(bucket, SIZE_STEPS.length - 1)
}

export function VocWordCloud({ keywords }: IVocWordCloudProps) {
  return (
    <div className="rounded-[14px] border border-hair p-4">
      <h2 className="text-sm font-semibold">In their words</h2>
      <p className="mt-[3px] text-[11.5px] leading-[1.4] text-muted">
        The language customers actually use.
      </p>

      {keywords.length === 0 ? (
        <p className="mt-3 py-2 text-xs text-faint">No keywords yet.</p>
      ) : (
        <div className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          {keywords.map((keyword, index) => (
            <span
              key={keyword}
              className={`font-semibold text-[#3f9b2b] ${SIZE_STEPS[stepFor(index, keywords.length)]}`}
            >
              {keyword}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
