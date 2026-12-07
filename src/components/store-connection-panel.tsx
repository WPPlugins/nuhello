import { useRef } from 'react'
import { Button } from '@plugins/ui/button'
import { Note } from '@plugins/ui/note'
import { SectionLabel } from '@plugins/ui/section-label'
import { Skeleton } from '@plugins/ui/skeleton'
import { Surface } from '@plugins/ui/surface'
import { Tag } from '@plugins/ui/tag'
import { ButtonVariant, Tone } from '@plugins/ui/ui.interfaces'

import { getNuhelloConfig } from '@/config/client-config'
import { useConnectStoreMutation } from '@/hooks/use-connect-store.mutation'
import { useDisconnectStoreMutation } from '@/hooks/use-disconnect-store.mutation'
import { useStoreAccessQuery } from '@/hooks/use-store-access.query'

const SCOPE_SEPARATOR = ', '

export function StoreConnectionPanel() {
  const { isWooCommerceActive } = getNuhelloConfig()
  const storeAccess = useStoreAccessQuery()
  const connectStore = useConnectStoreMutation()
  const disconnectStore = useDisconnectStoreMutation()
  const isRunning = useRef(false)

  if (!isWooCommerceActive) {
    return null
  }

  const isConnected = storeAccess.data?.hasStoredKey === true
  const grantedScopes = storeAccess.data?.grantedScopes ?? []

  const runStoreAction = () => {
    if (isRunning.current) {
      return
    }
    isRunning.current = true

    const action = isConnected ? disconnectStore : connectStore
    action.mutate(undefined, {
      onSettled: () => {
        isRunning.current = false
      },
    })
  }

  return (
    <div className="mb-6">
      <SectionLabel className="mb-2">Your store</SectionLabel>
      <Surface className="p-4">
        <div className="mb-1 flex items-center gap-2">
          <p className="text-[13px] font-semibold">WooCommerce</p>
          <Tag
            label={isConnected ? 'Connected' : 'Not connected'}
            tone={isConnected ? Tone.Ok : Tone.Neutral}
            hasDot
          />
        </div>
        <p className="text-xs text-muted">
          Let the chatbot answer questions about orders. WooCommerce only issues store-wide read
          keys, so the key can read your whole store — nuhello reads orders only, and never writes.
          Disconnecting revokes the key.
        </p>

        {isConnected && grantedScopes.length > 0 && (
          <p className="mt-2 text-xs text-faint">
            nuhello reads: {grantedScopes.join(SCOPE_SEPARATOR)}
          </p>
        )}

        {storeAccess.isPending && <Skeleton className="mt-3 h-10 w-[153px] rounded-control" />}

        {storeAccess.isError && (
          <Note tone={Tone.Critical} className="mt-3">
            Could not read your store connection.{' '}
            <button
              type="button"
              onClick={() => void storeAccess.refetch()}
              className="font-semibold underline"
            >
              Try again
            </button>
          </Note>
        )}

        {storeAccess.isSuccess && (
          <Button
            variant={isConnected ? ButtonVariant.Outline : ButtonVariant.Primary}
            disabled={connectStore.isPending || disconnectStore.isPending}
            onClick={runStoreAction}
            className="mt-3"
          >
            {storeActionLabel({
              isConnected,
              isBusy: connectStore.isPending || disconnectStore.isPending,
            })}
          </Button>
        )}
      </Surface>
    </div>
  )
}

interface IStoreActionLabelPayload {
  isConnected: boolean
  isBusy: boolean
}

function storeActionLabel(payload: IStoreActionLabelPayload) {
  if (payload.isConnected) {
    return payload.isBusy ? 'Disconnecting…' : 'Disconnect store'
  }
  return payload.isBusy ? 'Connecting…' : 'Connect store'
}
