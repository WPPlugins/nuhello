import type { AiChatChunkType, AiChatRole, AiChatSurface } from './ai-chat.enums'

export interface IAiChatHistoryEntry {
  readonly role: AiChatRole
  readonly content: string
}

export interface IAiChatPageContext {
  readonly url: string
  readonly title: string
  readonly text: string
}

export interface IAiChatRequestPayload {
  readonly botId: string
  readonly conversationId: string | null
  readonly message: string
  readonly surface: AiChatSurface
  readonly history: readonly IAiChatHistoryEntry[]
  readonly pageContext: IAiChatPageContext | null
}

export interface IAiChatStreamChunk {
  readonly type: AiChatChunkType
  readonly content: string | null
}
