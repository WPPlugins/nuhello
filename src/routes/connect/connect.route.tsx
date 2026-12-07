import { useState } from 'react'
import { Button } from '@plugins/ui/button'
import { NuhelloLogo } from '@plugins/ui/nuhello-logo'
import { AvatarTone, ButtonVariant } from '@plugins/ui/ui.interfaces'

import { AccountRow } from '@/components/account-row'
import { ScopeList } from '@/components/scope-list'
import { SectionLabel } from '@plugins/ui/section-label'
import { getNuhelloConfig } from '@/config/client-config'
import { canManageConnection, startConnect } from '@/services/connect.service'
import { ConnectStatusNotice } from '@/routes/connect/connect-status-notice'

function initialsFor(email: string) {
  const name = email.split('@')[0] ?? ''
  const letters = name.replace(/[^a-zA-Z]/g, '')
  return (letters.slice(0, 2) || 'NU').toUpperCase()
}

export function ConnectRoute() {
  const [isRedirecting, setIsRedirecting] = useState(false)
  const { siteLabel, wpEmail } = getNuhelloConfig()

  const handleAuthorize = () => {
    setIsRedirecting(true)
    startConnect()
  }

  return (
    <div className="nh-root flex min-h-[calc(100vh-140px)] items-center justify-center px-4 py-8 font-sans text-ink">
      <div className="w-full max-w-[520px] rounded-art bg-white p-8 shadow-[0_1px_2px_rgba(16,12,28,.05),0_8px_24px_-12px_rgba(16,12,28,.14)]">
        <div className="mb-6 text-center">
          <NuhelloLogo className="mx-auto" />
        </div>

        <h1 className="mb-2 text-center text-xl font-semibold tracking-[-0.5px]">
          Connect your WordPress site
        </h1>
        <p className="mb-6 text-center text-xs text-muted">
          Grant this site access to your nuhello account.
        </p>

        <div className="mb-3">
          <AccountRow
            label="Authorizing as"
            value={wpEmail}
            initials={initialsFor(wpEmail)}
            tone={AvatarTone.Dark}
          />
        </div>
        <div className="mb-6">
          <AccountRow label="Into site" value={siteLabel} initials="WP" />
        </div>

        <SectionLabel className="mb-3.5">{`${siteLabel} will be able to`}</SectionLabel>
        <div className="mb-6">
          <ScopeList />
        </div>

        <div className="mb-2">
          <Button
            isFullWidth
            disabled={!canManageConnection() || isRedirecting}
            onClick={handleAuthorize}
          >
            {isRedirecting ? 'Opening nuhello…' : 'Authorize'}
          </Button>
        </div>
        <Button variant={ButtonVariant.Ghost} isFullWidth disabled={isRedirecting}>
          Cancel
        </Button>

        <div className="mt-5">
          <ConnectStatusNotice />
        </div>
      </div>
    </div>
  )
}
