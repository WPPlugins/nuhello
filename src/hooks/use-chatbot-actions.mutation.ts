import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { rememberSavedChatbot } from '@/config/client-config'
import { OWNED_CHATBOTS_KEY } from '@/hooks/use-owned-chatbots.query'
import { SetupStep } from '@/models/setup.interfaces'
import { saveChatbot } from '@/services/chatbot.service'
import { useSessionStore } from '@/stores/session.store'
import { useSetupStore } from '@/stores/setup.store'

export function useSwitchChatbotMutation() {
  return useMutation({
    mutationFn: saveChatbot,
    onSuccess: () => window.location.reload(),
    onError: () => toast.error('Could not switch chatbot. Try again.'),
  })
}

export function usePickChatbotMutation() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const setBotId = useSessionStore((state) => state.setBotId)
  const advanceTo = useSetupStore((state) => state.advanceTo)

  return useMutation({
    mutationFn: saveChatbot,
    onSuccess: (result) => {
      rememberSavedChatbot(result)
      setBotId(result.botId)
      advanceTo(SetupStep.EnableWidget)
      void navigate('/setup/widget')
    },
    onError: () => toast.error('Could not save that chatbot. Try again.'),
    onSettled: () => queryClient.invalidateQueries({ queryKey: [OWNED_CHATBOTS_KEY] }),
  })
}
