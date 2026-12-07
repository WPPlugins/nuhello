import type { IChatbotEmbed } from '@plugins/types/chatbot'
import { Note } from '@plugins/ui/note'
import { Tone } from '@plugins/ui/ui.interfaces'

import { isSameSite } from '@/services/chatbot.service'

interface IWidgetStatusNoticeProps {
  embed: IChatbotEmbed | null
  siteLabel: string
  isMissing: boolean
}

export function WidgetStatusNotice({ embed, siteLabel, isMissing }: IWidgetStatusNoticeProps) {
  if (isMissing) {
    return (
      <Note tone={Tone.Warn} className="mb-5">
        <b className="font-semibold">This chatbot has no website set up yet.</b> Add a website to it
        in nuhello, then come back — the chat button cannot load until then.
      </Note>
    )
  }

  if (embed === null) {
    return null
  }

  if (!embed.isEnabled) {
    return (
      <Note tone={Tone.Warn} className="mb-5">
        <b className="font-semibold">This chatbot is switched off in nuhello.</b> Turning it on here
        will not show it to visitors until you enable the chatbot itself.
      </Note>
    )
  }

  if (embed.website !== null && !isSameSite({ website: embed.website, siteLabel })) {
    return (
      <Note tone={Tone.Warn} className="mb-5">
        <b className="font-semibold">
          This chatbot is registered to {embed.website}, not {siteLabel}.
        </b>{' '}
        The chat button will load against the wrong site. Change the chatbot website to {siteLabel}{' '}
        first.
      </Note>
    )
  }

  return null
}
