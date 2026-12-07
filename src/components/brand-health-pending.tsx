import { AuditStatus } from '@plugins/types/brand-health.enums'
import { Surface } from '@plugins/ui/surface'
import { SurfaceTone } from '@plugins/ui/ui.interfaces'

interface IBrandHealthPendingProps {
  status: string | null
  siteLabel: string
}

const RUNNING_STATUSES: string[] = [AuditStatus.InProgress, AuditStatus.Pending]

function messageFor(payload: IBrandHealthPendingProps) {
  if (RUNNING_STATUSES.includes(payload.status ?? '')) {
    return {
      title: 'First audit running',
      detail: `We are crawling ${payload.siteLabel} now. Scores appear when it finishes.`,
    }
  }

  if (payload.status === AuditStatus.Failed) {
    return {
      title: 'Last audit failed',
      detail: `We could not finish crawling ${payload.siteLabel}. The next run will try again.`,
    }
  }

  return {
    title: 'No audit yet',
    detail: `${payload.siteLabel} has not been crawled. Scores appear after the first audit.`,
  }
}

export function BrandHealthPending({ status, siteLabel }: IBrandHealthPendingProps) {
  const message = messageFor({ status, siteLabel })
  const isRunning = RUNNING_STATUSES.includes(status ?? '')

  return (
    <Surface tone={SurfaceTone.Sunk} className="px-5 py-7 text-center">
      {isRunning && (
        <span
          aria-hidden="true"
          className="inline-block size-[22px] animate-spin rounded-full border-2 border-hair border-t-brand"
        />
      )}
      <p className="mt-3.5 text-[15px] font-semibold">{message.title}</p>
      <p className="mt-1.5 text-xs text-muted">{message.detail}</p>
    </Surface>
  )
}
