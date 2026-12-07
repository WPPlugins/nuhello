import './index.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClientProvider } from '@tanstack/react-query'

import App from '@/App'
import { configureNuhelloApi } from '@/config/client-config'
import { queryClient } from '@/config/query-client'
import { useSessionStore } from '@/stores/session.store'

const MOUNT_ID = 'nuhello-app'

configureNuhelloApi({
  onUnauthorized: () => useSessionStore.getState().markSessionExpired(),
})

const container = document.getElementById(MOUNT_ID)
if (container) {
  createRoot(container).render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </StrictMode>,
  )
}
