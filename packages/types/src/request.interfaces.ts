export interface IProblemDetails {
  type?: string
  title: string
  status: number
  detail?: string
  code?: string
  correlationId?: string
}

export interface IApiEnvelope<TPayload> {
  success: boolean
  statusCode: number
  message: string
  payload: TPayload
}

export interface IPaginatedQuery {
  page?: number
  pageSize?: number
}

export interface IPaginatedResponse<TItem> {
  items: TItem[]
  total: number
  page: number
  pageSize: number
}
