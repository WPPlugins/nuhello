import { Avatar } from '@plugins/ui/avatar'
import { AvatarTone } from '@plugins/ui/ui.interfaces'

interface IWorkspaceIdentityProps {
  siteLabel: string
  email: string
}

function initialsFor(email: string) {
  const name = email.split('@')[0] ?? ''
  const letters = name.replace(/[^a-zA-Z]/g, '')
  return (letters.slice(0, 2) || 'NU').toUpperCase()
}

export function WorkspaceIdentity({ siteLabel, email }: IWorkspaceIdentityProps) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="text-right leading-[1.3]">
        <p className="text-[13px] font-semibold">{siteLabel}</p>
        <p className="text-[11.5px] text-muted">{email}</p>
      </div>
      <Avatar initials={initialsFor(email)} tone={AvatarTone.Dark} />
    </div>
  )
}
