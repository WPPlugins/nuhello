import { SectionLabel } from './section-label'
import { Surface } from './surface'

interface IVocEmptyStateProps {
  label: string
}

export function VocEmptyState({ label }: IVocEmptyStateProps) {
  return (
    <Surface className="px-6 py-16 text-center">
      <SectionLabel className="mb-2">Voice of Customer</SectionLabel>
      <p className="text-[13px] text-muted">{label}</p>
    </Surface>
  )
}
