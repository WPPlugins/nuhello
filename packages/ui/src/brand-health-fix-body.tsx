import type { IBrandHealthFix } from '@plugins/types/brand-health'

interface IBrandHealthFixBodyProps {
  fix: IBrandHealthFix
}

export function BrandHealthFixBody({ fix }: IBrandHealthFixBodyProps) {
  return (
    <div>
      <h4 className="text-[12.5px] font-semibold">{fix.bodyTitle}</h4>
      <p className="mt-1 text-[11.5px] text-muted">{fix.bodyHint}</p>

      {fix.steps !== undefined && (
        <ol className="mt-3 flex flex-col gap-2">
          {fix.steps.map((step, index) => (
            <li key={step} className="flex gap-2.5 text-[12.5px] text-ink-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-hair-2 text-[10px] font-bold">
                {index + 1}
              </span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      )}

      {fix.fileName !== undefined && (
        <pre className="mt-3 overflow-x-auto rounded-control bg-sunk p-3 text-[11px] leading-relaxed">
          {fix.fileContent}
        </pre>
      )}

      {fix.pages !== undefined && (
        <ul className="mt-3 flex flex-col gap-2">
          {fix.pages.map((page) => (
            <li key={page.path} className="rounded-control border border-hair p-3">
              <p className="text-[11px] font-bold text-ink-2">{page.path}</p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-muted">{page.draft}</p>
            </li>
          ))}
        </ul>
      )}

      {fix.assets !== undefined && (
        <ul className="mt-3 flex flex-col gap-2">
          {fix.assets.map((asset) => (
            <li key={asset.name} className="flex items-center justify-between gap-3 text-[11.5px]">
              <span className="min-w-0 flex-1 truncate text-ink-2">{asset.name}</span>
              <span className="shrink-0 text-muted">{`${asset.beforeSize} → ${asset.afterSize}`}</span>
            </li>
          ))}
        </ul>
      )}

      {fix.links !== undefined && (
        <ul className="mt-3 flex flex-col gap-2">
          {fix.links.map((link) => (
            <li key={link.sourcePath} className="rounded-control border border-hair p-3">
              <p className="text-[11px] font-bold text-ink-2">{link.sourcePath}</p>
              <p className="mt-1 text-[11.5px] text-muted">{`${link.brokenTarget} → ${link.suggestedTarget}`}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
