import { useEffect } from 'react'
import { toast } from 'sonner'

import { getNuhelloConfig } from '@/config/client-config'
import { ConnectStatus } from '@/models/window-config.enums'

const SUCCESS_MESSAGES: Partial<Record<ConnectStatus, string>> = {
  [ConnectStatus.Connected]: 'This site is now connected to nuhello.',
}

const ERROR_MESSAGES: Partial<Record<ConnectStatus, string>> = {
  [ConnectStatus.Busy]:
    'A store change is still in progress on this site. Wait a moment, then disconnect again.',
}

function announceConnectStatus(connectStatus: ConnectStatus) {
  const success = SUCCESS_MESSAGES[connectStatus]
  if (success) {
    toast.success(success)
    return
  }

  const error = ERROR_MESSAGES[connectStatus]
  if (error) {
    toast.error(error)
  }
}

export function useConnectStatus() {
  const { connectStatus } = getNuhelloConfig()

  useEffect(() => {
    announceConnectStatus(connectStatus as ConnectStatus)
  }, [connectStatus])
}
