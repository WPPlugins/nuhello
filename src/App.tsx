import { RouterProvider } from 'react-router'
import { Toaster } from 'sonner'

import { useConnectStatus } from '@/hooks/use-connect-status'
import { appRouter } from '@/routes/app-router'
import { ConnectRoute } from '@/routes/connect/connect.route'
import { useSessionStore } from '@/stores/session.store'

export default function App() {
  const isConnected = useSessionStore((state) => state.isConnected)
  useConnectStatus()

  return (
    <>
      {isConnected ? <RouterProvider router={appRouter} /> : <ConnectRoute />}
      <Toaster />
    </>
  )
}
