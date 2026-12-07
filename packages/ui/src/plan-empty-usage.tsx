import { Surface } from './surface'
import { SurfaceTone } from './ui.interfaces'

interface IPlanEmptyUsageProps {
  label: string
}

export function PlanEmptyUsage({ label }: IPlanEmptyUsageProps) {
  return (
    <Surface tone={SurfaceTone.Sunk} className="mb-5 px-5 py-10 text-center text-[13px] text-muted">
      {label}
    </Surface>
  )
}
