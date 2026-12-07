import type { IWordpressChatbot } from '@plugins/types/chatbot'
import { Note } from '@plugins/ui/note'
import { Tone } from '@plugins/ui/ui.interfaces'

import { isMatchedToSite } from '@/services/chatbot.service'

interface IChatbotMatchNoticeProps {
  chatbots: IWordpressChatbot[]
  siteLabel: string
}

export function ChatbotMatchNotice({ chatbots, siteLabel }: IChatbotMatchNoticeProps) {
  const matched = chatbots.filter((chatbot) => isMatchedToSite({ chatbot, siteLabel }))

  if (matched.length === 0) {
    return (
      <Note tone={Tone.Warn} className="mb-5">
        <b className="font-semibold">No chatbot is set to {siteLabel}.</b> A chatbot only shows its
        chat button on the website saved against it, so visitors here will not see one until you
        point a chatbot at {siteLabel}.
      </Note>
    )
  }

  if (matched.length > 1) {
    return (
      <Note tone={Tone.Info} className="mb-5">
        <b className="font-semibold">
          {matched.length} chatbots are set to {siteLabel}.
        </b>{' '}
        Pick the one visitors should see here.
      </Note>
    )
  }

  return (
    <Note tone={Tone.Ok} className="mb-5">
      <b className="font-semibold">
        {matched[0]?.name} is already set to {siteLabel}.
      </b>{' '}
      That is why it is picked for you. Change it if that is wrong.
    </Note>
  )
}
