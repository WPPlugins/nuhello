import { getNuhelloConfig } from '@/config/client-config'

export function canManageConnection() {
  const { connectUrl, disconnectUrl } = getNuhelloConfig()
  return connectUrl !== '' && disconnectUrl !== ''
}

export function startConnect() {
  const { connectUrl } = getNuhelloConfig()
  if (connectUrl === '') {
    return
  }
  window.location.assign(connectUrl)
}

export function startDisconnect() {
  const { disconnectUrl } = getNuhelloConfig()
  if (disconnectUrl === '') {
    return
  }
  window.location.assign(disconnectUrl)
}
