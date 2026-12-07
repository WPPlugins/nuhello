import { cn } from './cn'

interface IMeterProps {
  value: number
  label: string
  isWarning?: boolean
  className?: string
}

export function Meter({ value, label, isWarning = false, className }: IMeterProps) {
  return (
    <div
      role="meter"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className={cn('h-1.5 overflow-hidden rounded-full bg-track', className)}
    >
      <span
        className={cn('block h-full rounded-full', isWarning ? 'bg-warn' : 'bg-brand-600')}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  )
}
