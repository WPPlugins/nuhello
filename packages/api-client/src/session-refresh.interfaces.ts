export interface IRotatedSession {
  token: string
  refreshToken: string
}

export interface ISessionRefreshPayload {
  baseURL: string
  read: () => Promise<string | null>
  persist: (session: IRotatedSession) => Promise<void>
}
