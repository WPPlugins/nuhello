import { NuhelloMark } from '@plugins/ui/nuhello-mark'
import { cn } from '@plugins/ui/cn'

interface IWidgetPreviewProps {
  siteLabel: string
  isEnabled: boolean
}

export function WidgetPreview({ siteLabel, isEnabled }: IWidgetPreviewProps) {
  return (
    <div className="relative h-[150px] overflow-hidden rounded-control border border-hair bg-white">
      <div className="flex h-[26px] items-center gap-1.5 border-b border-hair bg-sunk px-2.5">
        <span className="size-1.5 rounded-full bg-check-off" />
        <span className="size-1.5 rounded-full bg-check-off" />
        <span className="ml-1.5 font-mono text-[9px] text-faint">{siteLabel}</span>
      </div>

      <div className="p-3.5">
        <div className="mb-2 h-[7px] w-[55%] rounded bg-hair-2" />
        <div className="mb-2 h-[7px] w-[80%] rounded bg-hair-2" />
        <div className="h-[7px] w-[40%] rounded bg-hair-2" />
      </div>

      <span
        aria-hidden={!isEnabled}
        className={cn(
          'absolute bottom-3.5 right-3.5 grid size-11 place-items-center rounded-full bg-brand shadow-[0_6px_16px_-4px_rgba(62,32,90,.5)] transition-all duration-200',
          isEnabled ? 'scale-100 opacity-100' : 'scale-75 opacity-0',
        )}
      >
        <NuhelloMark isInverted className="h-[18px]" />
      </span>
    </div>
  )
}
