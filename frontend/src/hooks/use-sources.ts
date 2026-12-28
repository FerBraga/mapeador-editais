import { useQuery } from '@tanstack/react-query'
import { fetchSources, shouldRetryQuery } from '@/lib/api'
import { useAuth } from '@/lib/auth-context'

export function useSources() {
  const { token } = useAuth()
  return useQuery({
    queryKey: ['sources'],
    queryFn: () => fetchSources(token as string),
    enabled: Boolean(token),
    staleTime: 5 * 60 * 1000,
    retry: shouldRetryQuery,
  })
}
