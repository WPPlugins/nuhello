import { BillingState } from '@plugins/types/monetization.enums'

import { Button } from './button'
import { Note } from './note'
import { ButtonSize, ButtonVariant, Tone } from './ui.interfaces'

interface IPlanBillingNoticeProps {
  billingState: BillingState
  onOpenBilling: () => void
}

const NOTICES: Partial<Record<BillingState, string>> = {
  [BillingState.Unbilled]: 'This workspace is not on a paid plan yet.',
}

export function PlanBillingNotice({ billingState, onOpenBilling }: IPlanBillingNoticeProps) {
  const message = NOTICES[billingState]

  if (message === undefined) {
    return null
  }

  return (
    <Note tone={Tone.Info} className="mb-5 flex flex-wrap items-center gap-3">
      <span className="flex-1">
        <b className="font-semibold">{message}</b> Manage it in the nuhello dashboard.
      </span>
      <Button variant={ButtonVariant.Outline} size={ButtonSize.Small} onClick={onOpenBilling}>
        Open billing
      </Button>
    </Note>
  )
}
