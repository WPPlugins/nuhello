import { Button } from '@plugins/ui/button'
import { SectionLabel } from '@plugins/ui/section-label'
import { Surface } from '@plugins/ui/surface'
import { ButtonVariant } from '@plugins/ui/ui.interfaces'

import { getNuhelloConfig } from '@/config/client-config'
import { StoreConnectionPanel } from '@/components/store-connection-panel'
import { ChatbotSwitchPanel } from '@/routes/settings/chatbot-switch-panel'
import { canManageConnection, startDisconnect } from '@/services/connect.service'
import { useSessionStore } from '@/stores/session.store'

interface IDetailRowProps {
  label: string
  value: string
}

function DetailRow({ label, value }: IDetailRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-hair px-4 py-3 last:border-b-0">
      <dt className="text-[13px] text-muted">{label}</dt>
      <dd className="truncate text-[13px] font-semibold">{value}</dd>
    </div>
  )
}

export function SettingsRoute() {
  const user = useSessionStore((state) => state.user)
  const { siteLabel, wpEmail, pluginVersion, pluginInstalledLabel } = getNuhelloConfig()

  return (
    <div>
      <h2 className="mb-4 text-base font-semibold tracking-[-0.2px]">Settings</h2>

      <div className="grid items-start gap-y-6 lg:grid-cols-[1fr_1.2fr] lg:gap-x-12">
        <div>
          <SectionLabel className="mb-2">Connection</SectionLabel>
          <Surface className="mb-6 overflow-hidden">
            <dl>
              <DetailRow label="Site" value={siteLabel} />
              <DetailRow label="Account" value={user?.email ?? wpEmail} />
            </dl>
          </Surface>

          <SectionLabel className="mb-2">Plugin &amp; updates</SectionLabel>
          <Surface className="mb-3 overflow-hidden">
            <dl>
              <DetailRow label="Version" value={pluginVersion === '' ? 'Unknown' : pluginVersion} />
              <DetailRow label="Installed" value={pluginInstalledLabel} />
            </dl>
          </Surface>

          <StoreConnectionPanel />

          <SectionLabel className="mb-2">Danger zone</SectionLabel>
          <Surface className="p-4">
            <p className="text-[13px] font-semibold">Disconnect this site</p>
            <p className="mt-0.5 text-xs text-muted">
              The widget stops loading and this site forgets your nuhello account.
            </p>
            <Button
              variant={ButtonVariant.Outline}
              disabled={!canManageConnection()}
              onClick={startDisconnect}
              className="mt-3 text-crit hover:bg-crit-bg"
            >
              Disconnect
            </Button>
          </Surface>
        </div>

        <div>
          <ChatbotSwitchPanel />
        </div>
      </div>
    </div>
  )
}
