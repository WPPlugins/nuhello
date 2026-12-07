import { useNavigate } from 'react-router'
import { Button } from '@plugins/ui/button'
import { NuhelloLogo } from '@plugins/ui/nuhello-logo'
import { Surface } from '@plugins/ui/surface'
import { cn } from '@plugins/ui/cn'
import { SurfaceTone } from '@plugins/ui/ui.interfaces'

import { InlineRetryNote } from '@/components/inline-retry-note'
import { WidgetPreview } from '@/components/widget-preview'
import { WidgetStatusNotice } from '@/components/widget-status-notice'
import { getNuhelloConfig } from '@/config/client-config'
import { useChatbotEmbedQuery } from '@/hooks/use-chatbot.query'
import { useSaveWidgetStateMutation } from '@/hooks/use-save-widget-state.mutation'
import { SetupStep } from '@/models/setup.interfaces'
import { isMissingWebsiteError } from '@/services/widget.service'
import { useSetupStore } from '@/stores/setup.store'

export function EnableWidgetRoute() {
  const navigate = useNavigate()
  const { siteLabel, isWidgetEnabled } = getNuhelloConfig()
  const advanceTo = useSetupStore((state) => state.advanceTo)

  const embedQuery = useChatbotEmbedQuery()
  const save = useSaveWidgetStateMutation()

  const isEnabled = save.data?.isEnabled ?? isWidgetEnabled
  const isMissing = isMissingWebsiteError(embedQuery.error)
  const hasFailed = embedQuery.isError && !isMissing

  function finishSetup() {
    advanceTo(SetupStep.Done)
    void navigate('/')
  }

  return (
    <div className="nh-root flex min-h-[calc(100vh-140px)] items-center justify-center px-4 py-8 font-sans text-ink">
      <div className="w-full max-w-[520px] rounded-art bg-white p-8 shadow-[0_1px_2px_rgba(16,12,28,.05),0_8px_24px_-12px_rgba(16,12,28,.14)]">
        <div className="mb-6 text-center">
          <NuhelloLogo className="mx-auto" />
        </div>

        <h1 className="mb-2 text-center text-xl font-semibold tracking-[-0.5px]">
          Put nuhello on your site
        </h1>
        <p className="mb-6 text-center text-xs text-muted">
          Nothing is visible to visitors until you switch this on.
        </p>

        {hasFailed ? (
          <div className="mb-5">
            <InlineRetryNote
              message="Could not reach nuhello. The widget settings for this chatbot could not be loaded."
              onRetry={() => void embedQuery.refetch()}
            />
          </div>
        ) : (
          <WidgetStatusNotice
            embed={embedQuery.data ?? null}
            siteLabel={siteLabel}
            isMissing={isMissing}
          />
        )}

        <Surface tone={SurfaceTone.Sunk} className="mb-5 p-5">
          <WidgetPreview siteLabel={siteLabel} isEnabled={isEnabled} />

          <div className="mt-4 flex items-center gap-3.5">
            <label htmlFor="nuhello-widget-toggle" className="min-w-0 flex-1">
              <span className="block text-sm font-semibold">Show the widget on {siteLabel}</span>
              <span className="mt-0.5 block text-xs text-muted">
                {save.isPending
                  ? 'Saving…'
                  : 'Bottom right on every page. You can exclude pages later.'}
              </span>
            </label>
            <button
              id="nuhello-widget-toggle"
              type="button"
              role="switch"
              aria-checked={isEnabled}
              disabled={save.isPending}
              onClick={() => save.mutate({ isEnabled: !isEnabled })}
              className={cn(
                'relative h-[26px] w-11 flex-none rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-60',
                isEnabled ? 'bg-brand' : 'bg-check-off',
              )}
            >
              <span
                className={cn(
                  'absolute top-[3px] size-5 rounded-full bg-white transition-all',
                  isEnabled ? 'right-[3px]' : 'left-[3px]',
                )}
              />
            </button>
          </div>
        </Surface>

        <Button isFullWidth disabled={save.isPending} onClick={finishSetup}>
          Finish setup
        </Button>
      </div>
    </div>
  )
}
