import { create } from 'zustand'
import type { IChatbotDetail } from '@plugins/types/chatbot'

import { getNuhelloConfig } from '@/config/client-config'
import type { INuhelloConnectedUser } from '@/models/window-config.interfaces'

interface ISessionState {
  botId: string
  isConnected: boolean
  user: INuhelloConnectedUser | null
  chatbot: IChatbotDetail | null
  setBotId: (botId: string) => void
  setChatbot: (chatbot: IChatbotDetail) => void
  markSessionExpired: () => void
}

export const useSessionStore = create<ISessionState>((set) => ({
  botId: getNuhelloConfig().botId,
  isConnected: getNuhelloConfig().isConnected,
  user: getNuhelloConfig().user,
  chatbot: null,
  setBotId: (botId) => set({ botId }),
  setChatbot: (chatbot) => set({ chatbot }),
  markSessionExpired: () => set({ isConnected: false, user: null, chatbot: null }),
}))
