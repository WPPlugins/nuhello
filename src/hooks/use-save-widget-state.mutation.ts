import { toast } from 'sonner'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { CHATBOT_EMBED_KEY } from '@/hooks/use-chatbot.query'
import { saveWidgetState } from '@/services/widget.service'

export function useSaveWidgetStateMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: saveWidgetState,
    onError: () => toast.error('Could not save the widget setting. Try again.'),
    onSettled: () => queryClient.invalidateQueries({ queryKey: [CHATBOT_EMBED_KEY] }),
  })
}
