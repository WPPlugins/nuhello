import { createHashRouter } from 'react-router'

import { AppLayout } from '@/layout/app-layout'
import { BrandHealthIssuesRoute } from '@/routes/brand-health/brand-health-issues.route'
import { BrandHealthRoute } from '@/routes/brand-health/brand-health.route'
import { DashboardRoute } from '@/routes/dashboard/dashboard.route'
import { InboxRoute } from '@/routes/inbox/inbox.route'
import { PlanRoute } from '@/routes/plan/plan.route'
import { EnableWidgetRoute } from '@/routes/setup/enable-widget.route'
import { PickChatbotRoute } from '@/routes/setup/pick-chatbot.route'
import { SettingsRoute } from '@/routes/settings/settings.route'
import { VoiceOfCustomerRoute } from '@/routes/voice-of-customer/voice-of-customer.route'

export const appRouter = createHashRouter([
  { path: '/setup/chatbot', element: <PickChatbotRoute /> },
  { path: '/setup/widget', element: <EnableWidgetRoute /> },
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardRoute /> },
      { path: 'brand-health', element: <BrandHealthRoute /> },
      { path: 'brand-health/issues', element: <BrandHealthIssuesRoute /> },
      { path: 'voice-of-customer', element: <VoiceOfCustomerRoute /> },
      { path: 'inbox', element: <InboxRoute /> },
      { path: 'plan', element: <PlanRoute /> },
      { path: 'settings', element: <SettingsRoute /> },
    ],
  },
])
