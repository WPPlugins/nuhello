import { useCallback, useState } from 'react'
import { NavLink } from 'react-router'
import { cn } from '@plugins/ui/cn'

import { useDismissOnOutside } from '@/hooks/use-dismiss-on-outside'
import { WorkspaceIdentity } from '@/components/workspace-identity'
import { canManageConnection, startDisconnect } from '@/services/connect.service'
import { openPortalHome } from '@/services/portal-link.service'

interface IAccountMenuProps {
  siteLabel: string
  email: string
}

export function AccountMenu({ siteLabel, email }: IAccountMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const close = useCallback(() => setIsOpen(false), [])
  const containerRef = useDismissOnOutside({ isOpen, onDismiss: close })

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
        className={cn(
          'flex items-center gap-2.5 rounded-control px-2 py-1.5 transition-colors hover:bg-sunk',
          isOpen && 'bg-sunk',
        )}
      >
        <WorkspaceIdentity siteLabel={siteLabel} email={email} />
      </button>

      {isOpen && (
        <div
          role="menu"
          className="absolute right-0 top-full z-20 mt-1.5 w-52 overflow-hidden rounded-control border border-hair bg-white py-1 shadow-[0_8px_24px_-8px_rgba(16,12,28,.18)]"
        >
          <NavLink
            to="/settings"
            role="menuitem"
            onClick={close}
            className="block px-3.5 py-2 text-left text-[13px] font-medium text-ink-2 hover:bg-sunk hover:text-ink"
          >
            Settings
          </NavLink>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              close()
              openPortalHome()
            }}
            className="flex w-full items-center gap-1.5 px-3.5 py-2 text-left text-[13px] font-medium text-ink-2 hover:bg-sunk hover:text-ink"
          >
            Open nuhello
            <span aria-hidden="true" className="text-[11px] text-faint">
              ↗
            </span>
          </button>

          <div className="my-1 border-t border-hair" />

          <button
            type="button"
            role="menuitem"
            disabled={!canManageConnection()}
            onClick={startDisconnect}
            className="block w-full px-3.5 py-2 text-left text-[13px] font-medium text-crit hover:bg-crit-bg disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-transparent"
          >
            Disconnect
          </button>
        </div>
      )}
    </div>
  )
}
