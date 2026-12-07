import { Navigate, Outlet } from 'react-router'
import { NuhelloLogo } from '@plugins/ui/nuhello-logo'
import { Tag } from '@plugins/ui/tag'
import { Tone } from '@plugins/ui/ui.interfaces'

import { AccountMenu } from '@/components/account-menu'
import { ActiveChatbotLink } from '@/components/active-chatbot-link'
import { TabNav } from '@/components/tab-nav'
import { getNuhelloConfig } from '@/config/client-config'
import { SetupStep } from '@/models/setup.interfaces'
import { useSessionStore } from '@/stores/session.store'
import { useSetupStore } from '@/stores/setup.store'

export function AppLayout() {
  const user = useSessionStore((state) => state.user)
  const botId = useSessionStore((state) => state.botId)
  const step = useSetupStore((state) => state.step)
  const { siteLabel, wpEmail } = getNuhelloConfig()

  if (botId === '') {
    return <Navigate to="/setup/chatbot" replace />
  }

  if (step === SetupStep.EnableWidget) {
    return <Navigate to="/setup/widget" replace />
  }

  return (
    <div className="nh-root -mt-2.5 min-h-[calc(100vh-72px)] bg-white px-4 py-5 font-sans text-ink min-[783px]:-ml-5 min-[783px]:px-6">
      <h1 className="sr-only">nuhello</h1>

      <header className="mb-5 flex flex-wrap items-center gap-3">
        <NuhelloLogo />
        <Tag label="Connected" tone={Tone.Ok} hasDot />
        <ActiveChatbotLink />
        <div className="ml-auto flex items-center gap-3">
          <AccountMenu siteLabel={siteLabel} email={user?.email ?? wpEmail} />
        </div>
      </header>

      <TabNav />

      <main className="pt-6">
        <Outlet />
      </main>
    </div>
  )
}
