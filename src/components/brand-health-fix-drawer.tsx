import { X } from 'lucide-react'
import { Surface } from '@plugins/ui/surface'

import { BrandHealthFixBody } from '@plugins/ui/brand-health-fix-body'
import { useBrandHealthFixQuery } from '@/hooks/use-brand-health.query'
import { useDismissOnOutside } from '@/hooks/use-dismiss-on-outside'

interface IBrandHealthFixDrawerProps {
  botId: string
  issueId: string
  onClose: () => void
}

export function BrandHealthFixDrawer({ botId, issueId, onClose }: IBrandHealthFixDrawerProps) {
  const panelRef = useDismissOnOutside({ isOpen: true, onDismiss: onClose })

  const { data, isLoading, isError } = useBrandHealthFixQuery({ botId, issueId })

  return (
    <div className="fixed inset-0 z-[100000] flex justify-end bg-ink/25">
      <div ref={panelRef} className="h-full w-full max-w-[460px] overflow-y-auto bg-white p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-bold">
            {data !== undefined ? data.title : 'Suggested fix'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-control hover:bg-sunk"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {isLoading && <div className="nh-skeleton mt-5 h-48 rounded-box" />}

        {isError && (
          <p className="mt-5 text-[12.5px] text-crit">
            Could not load this fix. Close and try again.
          </p>
        )}

        {data !== undefined && (
          <div className="mt-4 flex flex-col gap-4">
            <p className="text-[12.5px] text-muted">{data.subtitle}</p>

            <Surface className="p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.4px] text-faint">
                Why it matters
              </p>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-2">{data.why}</p>
            </Surface>

            <Surface className="flex items-center gap-4 p-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.4px] text-faint">
                  {data.impact.categoryLabel}
                </p>
                <p className="mt-1 text-lg font-bold tabular-nums">
                  {`${data.impact.fromScore} → ${data.impact.toScore}`}
                </p>
              </div>
              <p className="min-w-0 flex-1 text-[11.5px] leading-relaxed text-muted">
                {data.impact.note}
              </p>
            </Surface>

            <p className="truncate text-[11.5px] text-muted">{data.scope}</p>

            <BrandHealthFixBody fix={data} />
          </div>
        )}
      </div>
    </div>
  )
}
