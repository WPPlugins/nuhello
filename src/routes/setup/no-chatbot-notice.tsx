import { Button } from '@plugins/ui/button'
import { Note } from '@plugins/ui/note'
import { Tone } from '@plugins/ui/ui.interfaces'

import { getNuhelloConfig } from '@/config/client-config'

export function NoChatbotNotice() {
  const { appBase, siteLabel } = getNuhelloConfig()

  return (
    <div>
      <Note tone={Tone.Warn} className="mb-5">
        <b className="font-semibold">No chatbot to connect.</b> You need a chatbot in a workspace
        you own before {siteLabel} can use one.
      </Note>

      <Button isFullWidth onClick={() => window.open(`${appBase}/chatbots`, '_blank')}>
        Create a chatbot
      </Button>
    </div>
  )
}
