import { getNuhelloConfig } from '@/config/client-config'
import { ConnectStatus } from '@/models/window-config.enums'

const MESSAGE_BY_STATUS: Partial<Record<ConnectStatus, string>> = {
  [ConnectStatus.Expired]:
    'That connection link expired. Links are valid for 15 minutes. Click Authorize to start a fresh one.',
  [ConnectStatus.Failed]:
    'nuhello turned down that connection link, usually because it was already used. Click Authorize to start a fresh one.',
  [ConnectStatus.Cancelled]: 'Connection cancelled. Nothing was changed on your site.',
  [ConnectStatus.Disconnected]: 'This site was disconnected from nuhello.',
}

const TONE_BY_STATUS: Partial<Record<ConnectStatus, string>> = {
  [ConnectStatus.Expired]: 'bg-warn-bg text-warn',
  [ConnectStatus.Failed]: 'bg-crit-bg text-crit',
  [ConnectStatus.Cancelled]: 'bg-warn-bg text-warn',
  [ConnectStatus.Disconnected]: 'bg-neutral-100 text-neutral-700',
}

export function ConnectStatusNotice() {
  const status = getNuhelloConfig().connectStatus as ConnectStatus
  const message = MESSAGE_BY_STATUS[status]

  if (!message) {
    return null
  }

  return (
    <div className={`flex gap-2.5 rounded-xl px-3.5 py-3 ${TONE_BY_STATUS[status] ?? ''}`}>
      <span className="mt-0.5 flex-none text-xs font-bold">!</span>
      <p className="text-xs leading-relaxed">{message}</p>
    </div>
  )
}
