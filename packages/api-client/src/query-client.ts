import { QueryClient, type UseMutationOptions, type UseQueryOptions } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import type { IProblemDetails } from '@plugins/types/request'

const MAX_RETRY = 3
const CLIENT_ERROR_MIN = 400
const CLIENT_ERROR_MAX = 500

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 0,
        retry: (failureCount, error) => {
          const status = (error as AxiosError).response?.status
          if (status && status >= CLIENT_ERROR_MIN && status < CLIENT_ERROR_MAX) {
            return false
          }
          return failureCount < MAX_RETRY
        },
      },
      mutations: { retry: false },
    },
  })
}

export type IApiError = AxiosError<IProblemDetails>

export type QueryConfig<TFn extends (...args: never[]) => unknown> = Omit<
  UseQueryOptions<Awaited<ReturnType<TFn>>, IApiError>,
  'queryKey' | 'queryFn'
>

export type MutationConfig<TFn extends (...args: never[]) => unknown> = UseMutationOptions<
  Awaited<ReturnType<TFn>>,
  IApiError,
  Parameters<TFn>[0]
>
