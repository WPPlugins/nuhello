import { LoaderCircle, RefreshCw } from 'lucide-react'
import { cn } from '@plugins/ui/cn'

import { useRunBrandHealthAuditMutation } from '@/hooks/use-run-brand-health-audit.mutation'

interface IBrandHealthRunAuditButtonProps {
  botId: string
  isRunning: boolean
}

const CONTROL_CLASSES =
  'flex h-9 items-center gap-2 rounded-control-sm border border-hair bg-white px-3.5 text-[13px] font-semibold'

export function BrandHealthRunAuditButton({ botId, isRunning }: IBrandHealthRunAuditButtonProps) {
  const { mutate, isPending } = useRunBrandHealthAuditMutation(botId)

  if (isRunning) {
    return (
      <span className={cn(CONTROL_CLASSES, 'text-muted')}>
        <LoaderCircle className="h-3.5 w-3.5 animate-spin text-brand" />
        Audit running
      </span>
    )
  }

  return (
    <button
      type="button"
      onClick={() => mutate()}
      disabled={isPending}
      className={cn(CONTROL_CLASSES, 'transition-colors hover:bg-sunk disabled:opacity-60')}
    >
      <RefreshCw className={cn('h-3.5 w-3.5', isPending && 'animate-spin')} />
      {isPending ? 'Starting…' : 'Run audit'}
    </button>
  )
}
