import { Avatar } from '@plugins/ui/avatar'
import { Surface } from '@plugins/ui/surface'
import { AvatarTone, SurfaceTone } from '@plugins/ui/ui.interfaces'

interface IAccountRowProps {
  label: string
  value: string
  initials: string
  tone?: AvatarTone
}

export function AccountRow({ label, value, initials, tone = AvatarTone.Light }: IAccountRowProps) {
  return (
    <Surface tone={SurfaceTone.Sunk} className="flex items-center gap-3 px-4 py-3.5">
      <Avatar initials={initials} tone={tone} />
      <div className="min-w-0 flex-1">
        <p className="mb-0.5 text-[11px] font-semibold uppercase tracking-[0.4px] text-faint">
          {label}
        </p>
        <p className="truncate text-sm font-semibold">{value}</p>
      </div>
    </Surface>
  )
}
