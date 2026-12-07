import { cn } from './cn'

interface ISectionLabelProps {
  children: string
  className?: string
}

export function SectionLabel({ children, className }: ISectionLabelProps) {
  return (
    <h2
      className={cn('text-[11px] font-semibold uppercase tracking-[0.4px] text-faint', className)}
    >
      {children}
    </h2>
  )
}
