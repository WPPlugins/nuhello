export enum AiChatChunkType {
  Begin = 'begin',
  ReasoningStep = 'reasoning_step',
  ToolStart = 'tool_start',
  ToolEnd = 'tool_end',
  Item = 'item',
  End = 'end',
}

export enum AiChatRole {
  User = 'user',
  Assistant = 'assistant',
}

export enum AiChatSurface {
  Personal = 'personal',
  Business = 'business',
  Workspace = 'workspace',
}
